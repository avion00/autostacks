import React, { useState, useEffect, useRef } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  Layers,
  Grid3x3,
  ListCheck,
  LayoutDashboard,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [openFeature, setOpenFeature] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  // ✅ GSAP animation setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards animation
      gsap.fromTo(
        ".feature-card",
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "App Development",
      description:
        "We build high-performance mobile and web apps with intuitive UI and scalable architecture.",
      expandedDescription:
        "From MVP to enterprise-grade platforms, we deliver seamless applications that balance design and functionality perfectly.",
      icon: <Layers size={16} className="text-primary" />,
    },
    {
      title: "Web Development",
      description:
        "Modern, responsive websites optimized for SEO, conversion, and speed.",
      expandedDescription:
        "We craft websites using React, Next.js, and Django — blending aesthetics, performance, and accessibility for a flawless web experience.",
      icon: <Grid3x3 size={16} className="text-primary" />,
    },
    {
      title: "SEO Optimization",
      description:
        "Grow organically and stay ahead of competitors with data-driven SEO strategies.",
      expandedDescription:
        "We conduct in-depth audits, optimize site structure, and build authority to drive sustainable traffic and boost search rankings.",
      icon: <LayoutDashboard size={16} className="text-primary" />,
    },
    {
      title: "AI Solutions",
      description:
        "We design custom AI systems that automate workflows and enable smarter decisions.",
      expandedDescription:
        "From chatbots to predictive analytics, we integrate machine learning and automation into your operations to unlock real business impact.",
      icon: <ListCheck size={16} className="text-primary" />,
    },
    {
      title: "Digital Marketing",
      description:
        "Data-driven campaigns that deliver measurable ROI across every channel.",
      expandedDescription:
        "We combine performance marketing, SEO, and creative storytelling to grow your brand visibility and customer engagement.",
      icon: <TrendingUp size={16} className="text-primary" />,
    },
    {
      title: "Branding & Identity",
      description:
        "Crafting powerful brand visuals that resonate with your audience.",
      expandedDescription:
        "Our creative team builds cohesive brand systems — from logos and typography to visual storytelling and identity design.",
      icon: <Briefcase size={16} className="text-primary" />,
    },
  ];

  const toggleFeature = (index: number) => {
    setOpenFeature(openFeature === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 md:py-28 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Glow background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/10 blur-[200px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center space-y-3 max-w-3xl mx-auto opacity-0"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">
            What We Can Do For You
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Services That <span className="text-primary">Scale With You</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We deliver future-ready digital solutions — blending strategy,
            design, and technology to accelerate your business in the AI era.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((feature, index) => (
            <Collapsible
              key={index}
              open={openFeature === index}
              onOpenChange={() => toggleFeature(index)}
              className={`feature-card relative rounded-2xl border transition-all duration-300 opacity-0
                ${
                  openFeature === index
                    ? "border-primary/40 shadow-md"
                    : "border-border shadow-sm"
                } 
                bg-card text-foreground hover:shadow-xl hover:-translate-y-1 hover:border-primary/30`}
            >
              <CollapsibleTrigger className="w-full text-left p-6 flex flex-col focus:outline-none">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${
                      openFeature === index ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CollapsibleTrigger>

              <CollapsibleContent className="px-6 pb-6 pt-2">
                <div className="border-t border-border/40 pt-4 text-sm text-muted-foreground">
                  <p>{feature.expandedDescription}</p>
                  <div className="mt-4 flex justify-end">
                    <button className="text-primary hover:text-primary/80 text-sm font-medium">
                      Learn more →
                    </button>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
