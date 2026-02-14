import React, { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import EmblaCarousel, { EmblaOptionsType } from "embla-carousel";
import Autoplay from "embla-carousel-autoplay";
import gsap from "gsap";

const Testimonials = () => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [embla, setEmbla] = useState<EmblaCarousel | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "Working with this team was seamless and professional. They understood our needs and delivered solutions that exceeded expectations.",
      author: "Om Prakash Mandal",
      position: "Executive Chairman, Apex Holdings",
      rating: 5,
      image: "/avatars/avatar1.jpg",
    },
    {
      quote:
        "They turned our complex vision into a stunning digital product that’s fast, scalable, and beautifully designed.",
      author: "Sagar Sah",
      position: "Founder, CloudEdge",
      rating: 5,
      image: "/avatars/avatar2.jpg",
    },
    {
      quote:
        "The automation workflows they built saved our team dozens of hours weekly. Excellent communication and speed!",
      author: "Priya Patel",
      position: "Marketing Director, BrightPath",
      rating: 5,
      image: "/avatars/avatar4.jpg",
    },
    {
      quote:
        "Their AI integration was a total game-changer. We’re seeing 2× more leads within the first month of deployment.",
      author: "Anish Sharma",
      position: "CTO, FinovateX",
      rating: 5,
      image: "/avatars/avatar5.jpg",
    },
    {
      quote:
        "They combine strategy, design, and engineering at an elite level. One of the best tech partners we’ve worked with.",
      author: "Elina Joshi",
      position: "Product Manager, Nexify",
      rating: 5,
      image: "/avatars/avatar6.jpg",
    },
    {
      quote:
        "Every milestone was on time and over-delivered. The results speak for themselves — beautiful and high-performing.",
      author: "Kiran Thapa",
      position: "Managing Director, BuildAI Nepal",
      rating: 5,
      image: "/avatars/avatar9.jpg",
    },
  ];

  // ---- Embla Setup ----
  useEffect(() => {
    if (!viewportRef.current) return;

    const emblaCarousel = EmblaCarousel(
      viewportRef.current,
      {
        loop: true,
        align: "center",
        dragFree: false,
        containScroll: "trimSnaps",
      } as EmblaOptionsType,
      [Autoplay({ delay: 5500 })]
    );

    setEmbla(emblaCarousel);
    emblaCarousel.on("select", () => {
      setSelectedIndex(emblaCarousel.selectedScrollSnap());
    });

    return () => emblaCarousel.destroy();
  }, []);

  const scrollPrev = () => embla?.scrollPrev();
  const scrollNext = () => embla?.scrollNext();

  // ---- Smooth GSAP Transitions ----
  useEffect(() => {
    if (!embla) return;
    const slides = viewportRef.current?.querySelectorAll(".embla__slide");
    slides?.forEach((slide, i) => {
      gsap.to(slide, {
        scale: i === selectedIndex ? 1.03 : 0.92,
        opacity: i === selectedIndex ? 1 : 0.6,
        rotateY: i === selectedIndex ? 0 : i % 2 === 0 ? 2 : -2,
        duration: 0.7,
        ease: "power3.out",
      });
    });
  }, [selectedIndex, embla]);

  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 blur-[180px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Testimonials
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Real stories from visionary leaders who trusted us to build their
            digital transformation.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Nav Buttons */}
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-background/80 border border-border rounded-full p-3 hover:bg-primary hover:text-primary-foreground transition-all shadow-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-background/80 border border-border rounded-full p-3 hover:bg-primary hover:text-primary-foreground transition-all shadow-sm"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Embla Viewport */}
          <div className="embla overflow-hidden" ref={viewportRef}>
            <div className="embla__container flex gap-10 md:gap-12 px-6">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="embla__slide flex-[0_0_90%] md:flex-[0_0_45%] lg:flex-[0_0_33%] transition-transform duration-500"
                >
                  <div className="testimonial-card relative flex flex-col justify-between p-8 md:p-10 rounded-3xl border border-border bg-card/80 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_50px_rgba(0,0,0,0.15)] transition-all duration-500">
                    {/* Quote Icon */}
                    <div className="absolute -top-4 right-8 text-primary/20">
                      <Quote className="h-12 w-12" />
                    </div>

                    {/* Stars */}
                    <div className="flex mb-5">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star
                          key={j}
                          className="h-5 w-5 fill-primary text-primary mr-1"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-md md:text-base text-foreground/90 italic mb-8 leading-relaxed">
                      “{t.quote}”
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-border/40 mb-6"></div>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={t.image}
                        alt={t.author}
                        className="h-14 w-14 rounded-full object-cover border border-border shadow-sm"
                        onError={(e) =>
                          ((e.currentTarget as HTMLImageElement).style.display =
                            "none")
                        }
                      />
                      <div>
                        <h4 className="font-semibold text-foreground text-lg">
                          {t.author}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {t.position}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-10 gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => embla?.scrollTo(i)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                  i === selectedIndex
                    ? "bg-primary scale-125"
                    : "bg-border hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
