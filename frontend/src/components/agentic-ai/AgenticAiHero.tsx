import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const AgenticAiHero = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/ai/agentic-bg.jpg"
          alt="Agentic AI Development"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
          Agentic AI Development
        </h1>

        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Autostacks empowers businesses to lead the next wave of innovation
          with <strong>Agentic AI</strong> — systems that reason, plan, and act
          autonomously. Our AI agents transform traditional workflows into
          self-optimizing, intelligent ecosystems that scale with your vision.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <Button
            size="lg"
            className="rounded-full px-8 py-6 text-base font-medium bg-primary shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Request a Consultation
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 py-6 text-base font-medium border-white/50 text-primary hover:bg-white/10"
          >
            Learn More
          </Button>
        </div>

        <div className="pt-10 text-sm text-white/70">
          Powering next-generation autonomy with reasoning, memory, and
          self-learning AI systems.
        </div>
      </div>

      {/* Animated Glow */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/30 blur-[160px] rounded-full opacity-30 animate-pulse" />
    </section>
  );
};

export default AgenticAiHero;
