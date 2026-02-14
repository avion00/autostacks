import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SuccessStories = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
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

      // Animate each card
      gsap.utils.toArray(".case-card").forEach((card: any, i: number) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stories = [
    {
      sector: "INSURANCE",
      title: "40% Reduced Claim Settlement Time",
      description:
        "AI-driven document classification streamlined claims, cutting review time and boosting customer satisfaction.",
      image: "/assets/insurence.jpg",
      gradient: "from-emerald-400/20 via-transparent to-background",
    },
    {
      sector: "HEALTHCARE",
      title: "95% Accuracy in Medical Claims",
      description:
        "Automated medical coding with full compliance, reducing errors and accelerating billing cycles.",
      image: "/assets/healthcare.jpg",
      gradient: "from-sky-400/20 via-transparent to-background",
    },
    {
      sector: "MANUFACTURING",
      title: "70% Faster CAD-to-BOM Estimates",
      description:
        "Blueprint automation and defect detection shortened inspection time while improving quality.",
      image: "/assets/menufacturing.jpg",
      gradient: "from-indigo-400/20 via-transparent to-background",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="success-stories"
      className="relative w-full py-20 md:py-28 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Subtle glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center space-y-3 max-w-3xl mx-auto opacity-100"
        >
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            AI Success Stories Across Industries
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Real Outcomes from AI-Powered Deployments
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            See how we apply AI to solve complex problems in insurance,
            healthcare, manufacturing, and more — delivering measurable impact.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {stories.map((story, index) => (
            <article
              key={index}
              className="case-card group flex flex-col rounded-2xl overflow-hidden border border-border bg-card text-foreground hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-52 md:h-56 lg:h-60 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Hide if no image
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-b ${story.gradient}`}
                ></div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6 md:p-7 bg-gradient-to-b from-background/70 to-background">
                <p className="text-xs font-semibold tracking-[0.15em] text-primary/80 uppercase mb-2">
                  {story.sector}
                </p>
                <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2 leading-snug">
                  {story.title}
                </h3>
                <p className="text-sm md:text-[15px] text-muted-foreground flex-1">
                  {story.description}
                </p>

                <div className="mt-6">
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-primary border border-primary/40 px-4 py-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                    View Solution
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
