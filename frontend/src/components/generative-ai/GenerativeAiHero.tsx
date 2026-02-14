import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const GenerativeAiHero = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/ai/genai-hero.jpg"
          alt="Generative AI Solutions"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
          Build Intelligent Experiences with Generative AI
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Autostacks leverages Generative AI to create content, automate
          workflows, design personalized experiences, and enable intelligent
          product features across industries using cutting-edge foundation
          models.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <Button
            size="lg"
            className="rounded-full px-8 py-6 text-base bg-primary shadow-lg"
          >
            Explore Generative AI Solutions <ChevronRight className="ml-2" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base border-white/50 text-primary hover:bg-white/10"
          >
            Book a Consultation
          </Button>
        </div>

        <div className="pt-10 text-sm text-white/70">
          Powering next-generation creativity and automation with GenAI.
        </div>
      </div>

      {/* Glow */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/30 blur-[140px] rounded-full opacity-30 animate-pulse" />
    </section>
  );
};

export default GenerativeAiHero;
