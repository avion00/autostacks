import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import TaskBoard from "./TaskBoard";
import { Loader } from "lucide-react";
import gsap from "gsap";

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // 🧩 new
  const [selectedModule, setSelectedModule] = useState("AI Chatbot");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(titleRef.current, { y: 100, opacity: 0, duration: 1 })
        .from(
          subtitleRef.current,
          { y: 50, opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(ctaRef.current, { y: 30, opacity: 0, duration: 0.6 }, "-=0.4");
    }, heroRef);
    setTimeout(() => setIsVisible(true), 300);
    return () => ctx.revert();
  }, []);

  // modules
  const modules = [
    "AI Chatbot",
    "Web Dev",
    "Mobile App",
    "Machine Learning",
    "OpenAI API",
    "Firebase",
    "Stripe",
  ];

  return (
    <section
      ref={heroRef}
      className="relative w-full py-12 md:py-20 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      {/* background */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[140px]"></div>
      </div>

      {/* content */}
      <div
        className={`relative z-10 max-w-5xl text-center space-y-6 transition-all duration-700 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full bg-muted text-primary">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Building the Future with AI
            <Loader className="h-3 w-3 animate-spin text-primary" />
          </span>
        </div>

        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tighter text-balance text-foreground"
        >
          AI That <span className="text-primary">Delivers ROI</span> — Fast,
          Secure, and Enterprise-Ready
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance"
        >
          We design and build intelligent solutions that automate workflows,
          enhance customer engagement, and unlock new revenue streams.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-6 items-center"
        >
          <Button className="bg-primary text-primary-foreground hover:bg-primary/80 text-base h-12 px-8">
            Schedule a Call
          </Button>
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent hover:text-accent-foreground text-base h-12 px-8"
          >
            View Our Solutions
          </Button>
        </div>
      </div>

      {/* interactive dashboard */}
      <div
        className={`w-full max-w-7xl mt-12 z-10 transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
        }`}
      >
        <div className="cosmic-glow relative rounded-xl overflow-hidden border border-border backdrop-blur-sm bg-card shadow-lg">
          <div className="flex h-[600px]">
            {/* Sidebar */}
            <div className="w-64 border-r border-border p-4 bg-card space-y-4 hidden md:block">
              <div className="text-xs text-muted-foreground uppercase mb-2">
                Modules
              </div>
              <div className="space-y-1">
                {modules.map((mod) => (
                  <button
                    key={mod}
                    onClick={() => setSelectedModule(mod)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all ${
                      selectedModule === mod
                        ? "bg-muted text-foreground font-medium"
                        : "text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    <div className="h-3 w-3 rounded-sm bg-muted-foreground/30"></div>
                    <span>{mod}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-4 bg-background overflow-hidden">
              <div className="flex items-center justify-between mb-6 min-w-0">
                <h3 className="font-medium text-foreground">
                  {selectedModule} Tasks
                </h3>
              </div>

              <TaskBoard activeModule={selectedModule} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
