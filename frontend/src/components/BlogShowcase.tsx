import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import EmblaCarousel, {
  EmblaOptionsType,
  EmblaCarouselType,
} from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { sampleBlogPosts, blogCategories } from "@/lib/blog";

gsap.registerPlugin(ScrollTrigger);

type Blog = {
  category: string;
  title: string;
  description: string;
  tags: string;
  tone: "blue" | "green" | "violet" | "amber" | "indigo";
  image: string;
  slug: string;
};

// Map a curated subset of real posts into the showcase format
const showcasePosts = [
  "ai-integration-business-automation",
  "how-to-build-whatsapp-chatbot-2025",
  "seo-checklist-2025-complete-guide",
  "ui-ux-design-trends-2025",
  "crm-development-case-study",
]
  .map((slug) => sampleBlogPosts.find((p) => p.slug === slug))
  .filter((p): p is typeof sampleBlogPosts[number] => Boolean(p));

const BLOGS: Blog[] = showcasePosts.map((post, index) => {
  const categoryInfo = blogCategories.find((c) => c.slug === post.category);
  const base: Blog = {
    category:
      (categoryInfo?.name || post.category).toUpperCase() +
      (index === 0 ? ", AUTOMATION" : ""),
    title: post.title,
    description: post.description,
    tags: post.tags.slice(0, 3).join(" · "),
    tone: "blue",
    image: post.image,
    slug: post.slug,
  };

  // Simple tone rotation for visual variety
  const tones: Blog["tone"][] = ["blue", "green", "violet", "amber", "indigo"];
  base.tone = tones[index % tones.length];
  return base;
});

const toneToGradient: Record<Blog["tone"], string> = {
  blue: "from-sky-400/30 via-transparent to-background",
  green: "from-emerald-400/30 via-transparent to-background",
  violet: "from-violet-400/30 via-transparent to-background",
  amber: "from-amber-400/30 via-transparent to-background",
  indigo: "from-indigo-400/30 via-transparent to-background",
};

const BlogShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);

  const autoplayRef = useRef(
    Autoplay({
      delay: 4800,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  useEffect(() => {
    if (!viewportRef.current) return;

    const options: EmblaOptionsType = {
      align: "start",
      loop: true,
      dragFree: false,
      skipSnaps: false,
    };

    const emblaInstance = EmblaCarousel(viewportRef.current, options, [
      autoplayRef.current,
    ]);
    setEmbla(emblaInstance);

    return () => {
      emblaInstance.destroy();
      setEmbla(null);
    };
  }, []);

  const scrollPrev = () => embla?.scrollPrev();
  const scrollNext = () => embla?.scrollNext();

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      // Blog cards fade-in
      const cards = gsap.utils.toArray<HTMLElement>(".blog-card");
      gsap.set(cards, { opacity: 0, y: 60 });
      cards.forEach((card, i) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blog-showcase"
      className="relative w-full py-20 md:py-28 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/5 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-14 md:space-y-16">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center space-y-3 max-w-3xl mx-auto"
        >
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            Our Blogs
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            The <span className="text-primary">AI Perspective</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Explore thought leadership, innovation stories, and insights on how
            AI is redefining industries.
          </p>
        </div>

        {/* Buttons (desktop) */}
        <button
          type="button"
          onClick={scrollPrev}
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-background/90 border border-border shadow-md hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-background/90 border border-border shadow-md hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Carousel */}
        <div ref={viewportRef} className="overflow-hidden">
          <div className="flex gap-6 md:gap-8">
            {BLOGS.map((blog, index) => (
              <article
                key={index}
                className="blog-card flex-[0_0_88%] sm:flex-[0_0_70%] md:flex-[0_0_50%] lg:flex-[0_0_38%] xl:flex-[0_0_32%]"
              >
                <Link 
                  to={`/blog/${blog.slug}`}
                  className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-card text-foreground shadow-[0_8px_28px_rgba(15,23,42,0.08)] hover:shadow-[0_16px_40px_rgba(15,23,42,0.15)] transition-all duration-500 h-full"
                >
                  {/* Image */}
                  <div className="relative h-52 md:h-56 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${
                        toneToGradient[blog.tone]
                      }`}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6 md:p-7 bg-gradient-to-b from-background/70 to-background">
                    <p className="text-[11px] md:text-xs font-semibold tracking-[0.18em] text-primary/80 uppercase mb-2">
                      {blog.category}
                    </p>
                    <h3 className="text-lg md:text-xl font-semibold leading-snug text-foreground mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-sm md:text-[15px] text-muted-foreground flex-1">
                      {blog.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-[11px] md:text-xs text-muted-foreground/80">
                        {blog.tags}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs md:text-sm font-medium text-primary border border-primary/40 px-3 py-1.5 rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                        Read More
                        <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={scrollPrev}
            className="h-9 w-9 flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="h-9 w-9 flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogShowcase;
