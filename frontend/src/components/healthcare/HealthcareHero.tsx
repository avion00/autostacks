import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const HealthcareHero = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/healthcare.jpg"
          alt="AI in Healthcare"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background dark:from-primary/70 dark:via-background/80 dark:to-background"></div>
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
          Transforming Healthcare with AI Innovation
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Empowering hospitals, clinics, and medical professionals with
          AI-driven automation — improving diagnostics, patient experience, and
          operational efficiency for a healthier tomorrow.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button
            size="lg"
            className="rounded-full px-8 py-6 text-base font-medium bg-primary shadow-lg"
          >
            Explore Healthcare Solutions
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-medium border-white/50 text-primary hover:bg-white/10"
          >
            Book a Consultation
          </Button>
        </div>

        <div className="pt-10 text-sm text-white/70">
          Trusted by healthcare innovators, hospitals, and biotech startups
          worldwide.
        </div>
      </div>

      {/* Subtle animated glow for premium feel */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/30 blur-[160px] rounded-full opacity-30 animate-pulse" />
    </section>
  );
};

export default HealthcareHero;
