import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    title: "SaaS Analytics Dashboard",
    category: "Web App UI/UX",
    image: "/assets/ui-ux/saas-dashboard.png",
    desc: "A clean and insight-focused analytics dashboard designed for product managers and founders.",
  },
  {
    title: "Finance Mobile App",
    category: "Mobile UI/UX",
    image: "/assets/ui-ux/finance-mobile-app.png",
    desc: "A modern, smooth, and intuitive mobile finance experience optimized for daily usage.",
  },
  {
    title: "E-Commerce Experience",
    category: "E-commerce UI/UX",
    image: "/assets/ui-ux/e-commerce-experience.png",
    desc: "Conversion-focused store with improved browsing flow, product clarity, and checkout optimization.",
  },
  {
    title: "AI Productivity Platform",
    category: "SaaS Platform",
    image: "/assets/ui-ux/ai-productivity-platform.png",
    desc: "An AI-powered workspace with a scalable design system and collaborative dashboards.",
  },
];

const UiUxPortfolio = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            A Glimpse Into Our{" "}
            <span className="text-primary">Design Excellence</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Here are selected projects that showcase how we blend creativity,
            usability, and business strategy — delivering stunning digital
            experiences across industries.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PROJECTS.map(({ title, category, desc, image }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden border border-border/60 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card"
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={image}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 p-5 text-white duration-300 group-hover:opacity-100 opacity-0">
                <p className="text-sm font-medium text-primary/80 uppercase tracking-wide">
                  {category}
                </p>

                <h3 className="text-xl font-semibold mt-1">{title}</h3>

                <p className="text-white/80 text-sm mt-2 leading-relaxed">
                  {desc}
                </p>
              </div>

              {/* Hidden top right arrow button */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="h-9 w-9 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <ArrowUpRight className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base hover:bg-primary hover:text-primary-foreground transition-all"
          >
            View Full Portfolio <ArrowUpRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UiUxPortfolio;
