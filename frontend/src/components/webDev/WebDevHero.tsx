import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const WebDevHero = () => (
  <section className="relative w-full min-h-[120vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="/assets/web-development/web-dev-hero.webp" 
        alt="Professional Web Development Services"
        className="w-full h-full object-cover"
      />
      {/* Optional gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
        Modern Web Development Solutions
      </h1>
      <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        We build high-performance, scalable web applications that drive business growth.
        From responsive websites to complex web platforms — our solutions combine cutting-edge
        technology with intuitive design to deliver exceptional user experiences.
      </p>
      <Button className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
        Start Your Project <ChevronRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  </section>
);

export default WebDevHero;
