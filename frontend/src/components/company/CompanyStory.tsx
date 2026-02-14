import React, { useEffect, useRef } from "react";
import {
  Rocket,
  Users,
  Award,
  TrendingUp,
  Bot,
  Brain,
  Globe2,
} from "lucide-react";

const CompanyStory = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  // GSAP animations (loaded lazily to avoid SSR issues)
  useEffect(() => {
    let ctx: any;

    const loadAnimations = async () => {
      const gsapModule = await import("gsap");
      const gsap = gsapModule.default;

      ctx = gsap.context(() => {
        // Intro animation for heading & cards
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from("[data-story-header]", {
          y: 40,
          opacity: 0,
          duration: 0.8,
        }).from(
          cardsRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.4"
        );
      }, sectionRef);
    };

    loadAnimations();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);
  const milestones = [
    {
      icon: Rocket,
      year: "2020",
      title: "AutoStacks Launched",
      description:
        "Started as a small engineering studio obsessed with practical AI and real business outcomes.",
      badge: "Foundation",
    },
    {
      icon: Users,
      year: "2021",
      title: "First Enterprise Wins",
      description:
        "Delivered our first wave of AI chatbots and automation projects for fast-growing startups.",
      badge: "Early Clients",
    },
    {
      icon: Bot,
      year: "2022",
      title: "AI at the Core",
      description:
        "Shifted fully into AI & ML – copilots, recommendation engines, NLP and computer vision.",
      badge: "AI Focus",
    },
    {
      icon: Brain,
      year: "2023",
      title: "ML Platform & Playbooks",
      description:
        "Codified our best practices into reusable ML pipelines, MLOps templates and accelerators.",
      badge: "ML Systems",
    },
    {
      icon: Award,
      year: "2024",
      title: "Recognised by Clients",
      description:
        "Became a long‑term AI partner for brands across finance, e‑commerce, SaaS and logistics.",
      badge: "Trusted Partner",
    },
    {
      icon: Globe2,
      year: "Today",
      title: "Global Delivery Pods",
      description:
        "Distributed AI product teams delivering end‑to‑end projects for customers worldwide.",
      badge: "Global Reach",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-background relative overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="text-center mb-14 space-y-4"
          data-story-header
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">
            Our Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            From Experiments to Enterprise‑Grade AI
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            A timeline of how AutoStacks evolved from a small engineering crew into an AI
            product studio delivering real systems for ambitious teams around the world.
          </p>
        </div>

        {/* Vertical timeline */}
        <div className="relative">
          {/* center line on desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border/60" />

          <div className="space-y-8">
            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className="md:grid md:grid-cols-2 md:gap-8 items-center"
                >
                  {/* spacer on one side for alternating layout */}
                  <div
                    className={`${
                      isLeft ? "order-1 md:order-1" : "order-1 md:order-2"
                    }`}
                  >
                    <div
                      ref={(el) => {
                        if (el) {
                          cardsRef.current[index] = el;
                        }
                      }}
                      className="relative flex gap-4 md:justify-end md:text-right group"
                    >
                      <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border/70 shadow-sm">
                        <milestone.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="md:max-w-md p-4 rounded-xl border border-border/70 bg-card/70 transition-all duration-300 group-hover:border-primary/50 group-hover:-translate-y-1 group-hover:shadow-lg">
                        <div className="flex items-center gap-2 mb-1 text-xs text-muted-foreground">
                          <span className="uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            {milestone.badge}
                          </span>
                          <span>{milestone.year}</span>
                        </div>
                        <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {milestone.description}
                        </p>
                        <p className="mt-3 text-xs text-muted-foreground">
                          AI, Product & Engineering
                        </p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${
                      isLeft ? "order-2 md:order-2" : "order-2 md:order-1"
                    } hidden md:block`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;
