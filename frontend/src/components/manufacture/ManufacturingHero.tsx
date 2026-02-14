import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const ManufacturingHero = () => (
  <section className="relative w-full min-h-[120vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="/manufacture/manufacturing1.jpeg"
        alt="Manufacturing AI Development"
        className="w-full h-full object-cover"
      />
      {/* Optional gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
        Manufacturing AI Development
      </h1>
      <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        We implement AI for manufacturing companies to optimize production and
        improve quality. Our team builds AI solutions that streamline operations
        and enhance output — positioning manufacturing companies at the
        forefront of the industry.
      </p>
      <Button className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
        Contact us <ChevronRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  </section>
);

export default ManufacturingHero;
