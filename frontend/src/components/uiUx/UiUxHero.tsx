import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const UiUxHero = () => {
  return (
    <section className="relative w-full min-h-[110vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/ui-ux/ui-ux-design-agency.jpg"
          alt="UI UX Design Agency"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
          Creating Digital Experiences That
          <span className="text-primary"> Inspire & Convert</span>
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          We design world-class user interfaces, intuitive workflows, and
          conversion-focused digital experiences that elevate brands and turn
          visitors into loyal customers.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button
            size="lg"
            className="rounded-full px-8 py-6 text-base bg-primary shadow-lg"
          >
            Explore Our UI/UX Work <ChevronRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base border-white/50 text-white hover:bg-white/10"
          >
            Book a Free Consultation
          </Button>
        </div>

        <p className="pt-10 text-sm text-white/70">
          Trusted by global brands, SaaS startups, and enterprise companies.
        </p>
      </div>

      {/* Subtle Ambient Glow */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-primary/30 blur-[180px] rounded-full opacity-30"></div>
    </section>
  );
};

export default UiUxHero;
