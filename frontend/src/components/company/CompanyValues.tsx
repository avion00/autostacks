import React from "react";
import {
  Heart,
  Lightbulb,
  Shield,
  Target,
  Users,
  Zap,
} from "lucide-react";

const CompanyValues = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "AI-First Thinking",
      badge: "Innovation",
      description:
        "We prototype fast, experiment with new models and turn ideas into working AI features.",
    },
    {
      icon: Target,
      title: "Outcome Over Output",
      badge: "Impact",
      description:
        "Every project is measured by business impact – revenue, efficiency or experience, not just tickets closed.",
    },
    {
      icon: Shield,
      title: "Responsible Engineering",
      badge: "Quality",
      description:
        "Security, reliability and observability are baked into our AI and platform work from day one.",
    },
    {
      icon: Users,
      title: "Product Partner, Not Vendor",
      badge: "Collaboration",
      description:
        "We embed with your team, share context, co-own the roadmap and build long-term partnerships.",
    },
    {
      icon: Heart,
      title: "Craft & Care",
      badge: "Experience",
      description:
        "Interfaces, copy, prompts and flows are crafted so AI feels helpful, human and on‑brand.",
    },
    {
      icon: Zap,
      title: "Move Fast, Stay Safe",
      badge: "Delivery",
      description:
        "We ship in small, safe increments – using experiments, feature flags and guardrails for AI systems.",
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 space-y-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">
            What It’s Like to Work With Us
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-1 tracking-tight">
            Our Core Values
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            These principles shape every AI product, platform and engagement we deliver at AutoStacks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl border border-border/60 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl group"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-8 w-20 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <value.icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {value.badge}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-border/60 to-transparent group-hover:from-primary/40 group-hover:via-primary/60 group-hover:to-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyValues;
