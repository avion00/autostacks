import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, MessageCircle, Bot, Zap } from "lucide-react";

const AiChatbotHero = () => {
  return (
    <section className="relative w-full min-h-[110vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
      {/* Background Image / Pattern */}
      <div className="absolute inset-0">
        <img
          src="/assets/ai/hero-cover.jpg"
          alt="AI Chatbots Hero"
          className="w-full h-full object-cover object-center opacity-80"
        />

        {/* Multi-layer gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-purple-700/20 mix-blend-overlay" />
      </div>

      {/* Decorative Glow Orb */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-primary/20 blur-[160px] rounded-full opacity-30 animate-pulse" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8">
        <div className="flex justify-center gap-3">
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm text-white border border-white/20">
            <Bot className="h-4 w-4" /> Enterprise AI Chatbots
          </span>
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm text-white border border-white/20">
            <Zap className="h-4 w-4" /> Instant Automation
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg">
          AI Chatbots That Convert, Automate &{" "}
          <span className="text-primary">Scale Your Business 24/7</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          Autostacks builds powerful AI chatbots for sales, support, onboarding,
          lead qualification, appointments, and automation. Intelligent,
          multilingual, human-like — available on web chat, WhatsApp, Instagram,
          Facebook, email, and internal CRMs.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
          <Button
            size="lg"
            className="rounded-full px-10 py-6 text-base font-medium shadow-lg hover:scale-105 transition"
          >
            Get an AI Chatbot Demo <ChevronRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-10 py-6 text-base font-medium border-white/60 text-white hover:bg-white/10"
          >
            Explore Use Cases
          </Button>
        </div>

        {/* Animated Value Points */}
        <div className="flex flex-wrap justify-center gap-6 pt-10 text-white/80 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-primary" /> Works 24/7 Across
            All Channels
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" /> Responds in{" "}
            <strong>0.3s</strong>
          </div>
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-primary" /> Human-like + Multi-Language
          </div>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default AiChatbotHero;
