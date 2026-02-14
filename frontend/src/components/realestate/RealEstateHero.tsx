import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const RealEstateHero = () => (
  <section className="relative w-full min-h-[120vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img
        src="/assets/real-estate2.jpg"
        alt="AI Solutions for Real Estate Industry"
        className="w-full h-full object-cover"
      />
      {/* Optional gradient overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
    </div>

    {/* Content */}
    <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
        AI & Automation for Real Estate Growth
      </h1>
      <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
        We help real estate companies modernize operations through intelligent
        automation. From AI lead qualification and property valuation to
        predictive investment analytics — our solutions simplify decisions,
        increase conversions, and maximize ROI.
      </p>
      <Button className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
        Contact us <ChevronRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  </section>
);

export default RealEstateHero;
