import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const AiConsultingHero = () => (
  <section className="relative w-full min-h-[120vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
    <div className="absolute inset-0">
      <img
        src="/assets/ai/consulting-service.jpg"
        alt="AI Consulting Services"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
    </div>

    <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
        Strategic AI Consulting for Business Transformation
      </h1>
      <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        Navigate your AI journey with expert guidance. We help organizations develop
        comprehensive AI strategies, identify high-impact use cases, and build roadmaps
        for successful implementation that deliver measurable business outcomes.
      </p>
      <Button className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
        Schedule a Consultation <ChevronRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  </section>
);

export default AiConsultingHero;
