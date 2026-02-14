import React, { useEffect, useRef } from "react";
import {
  SearchCheck,
  PenTool,
  ClipboardList,
  Boxes,
  Rocket,
  HeadphonesIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    title: "Discovery Workshop",
    description:
      "We dive into your goals, challenges, and workflows through immersive brainstorming sessions that define your vision.",
    icon: <SearchCheck className="h-6 w-6 text-primary" />,
    color: "from-blue-500/10 to-indigo-500/10",
  },
  {
    title: "Strategy & Solution Design",
    description:
      "We translate insights into a clear execution plan — combining UX design, prototyping, and solution architecture.",
    icon: <PenTool className="h-6 w-6 text-primary" />,
    color: "from-purple-500/10 to-pink-500/10",
  },
  {
    title: "Testing & QA",
    description:
      "Comprehensive validation and regression testing ensure every release meets our standards of performance and quality.",
    icon: <ClipboardList className="h-6 w-6 text-primary" />,
    color: "from-emerald-500/10 to-teal-500/10",
  },
  {
    title: "Development",
    description:
      "Our engineering team writes scalable, efficient, and clean code that brings your product vision to life.",
    icon: <Boxes className="h-6 w-6 text-primary" />,
    color: "from-cyan-500/10 to-blue-500/10",
  },
  {
    title: "Launch & Maintenance",
    description:
      "We manage your product’s launch, handle hosting, monitoring, and ensure post-launch optimization.",
    icon: <Rocket className="h-6 w-6 text-primary" />,
    color: "from-orange-500/10 to-rose-500/10",
  },
  {
    title: "Support & Customer Success",
    description:
      "We offer continuous product evolution, performance tracking, and on-demand support to ensure long-term success.",
    icon: <HeadphonesIcon className="h-6 w-6 text-primary" />,
    color: "from-fuchsia-500/10 to-purple-500/10",
  },
];

const ExecutionProcess = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".process-card");

      cards.forEach((card: any, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80, rotateX: 25, transformOrigin: "top center" },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: i * 0.05,
          }
        );
      });

      // Heading animation
      gsap.from(".process-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".process-header",
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Background aesthetic glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/3 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Section Header */}
      <div className="process-header text-center mb-20 space-y-4 relative z-10">
        <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">
          Our Execution Process
        </p>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          From <span className="text-primary">Concept</span> to{" "}
          <span className="text-primary">Launch</span>
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Our end-to-end process combines creativity, technology, and strategy —
          ensuring that each phase delivers measurable business value.
        </p>
      </div>

      {/* Process Timeline */}
      <div className="relative max-w-6xl mx-auto">
        {/* Central vertical timeline line */}
        <div className="hidden lg:block absolute left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-primary/60 to-transparent -translate-x-1/2 z-0"></div>

        <div className="space-y-16 lg:space-y-28 relative z-10">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={index}
                className={`process-card relative flex flex-col lg:flex-row ${
                  isLeft ? "lg:justify-start" : "lg:justify-end"
                }`}
              >
                <div
                  className={`relative w-full lg:w-[46%] rounded-3xl shadow-xl backdrop-blur-md border border-border/60 bg-gradient-to-br ${step.color} hover:border-primary/50 transition-all duration-500 hover:shadow-2xl p-8 md:p-10`}
                >
                  {/* Floating icon */}
                  <div className="absolute -top-7 left-8 flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 backdrop-blur-sm shadow-lg">
                    {step.icon}
                  </div>

                  {/* Step number */}
                  <span className="absolute top-6 right-8 text-sm font-semibold text-muted-foreground/60">
                    0{index + 1}
                  </span>

                  {/* Text */}
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line for each side */}
                <div
                  className={`hidden lg:block absolute top-1/2 h-[2px] w-12 bg-primary/40 ${
                    isLeft ? "right-[calc(50%-24px)]" : "left-[calc(50%-24px)]"
                  }`}
                >
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 ${
                      isLeft
                        ? "right-0 border-l-[8px] border-y-[5px] border-y-transparent border-l-primary"
                        : "left-0 border-r-[8px] border-y-[5px] border-y-transparent border-r-primary"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExecutionProcess;
