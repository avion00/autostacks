import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import TaskBoard from "./TaskBoard";
import { 
  Loader, 
  Bot, 
  Brain, 
  Globe, 
  Smartphone, 
  Cloud,
  Sparkles,
  Cpu,
  CloudLightning,
  BarChart3,
  Zap,
  Target
} from "lucide-react";
import gsap from "gsap";

import TrustedBy from "@/components/TrustedBy";


const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [selectedModule, setSelectedModule] = useState("AI Solutions");
  const [isVisible, setIsVisible] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
      })
        .from(
          subtitleRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ctaRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        );
    }, heroRef);

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  // Dynamic words for rotation
  const dynamicWords = [
    "AI-Powered Solutions",
    "Machine Learning Models",
    "Intelligent Automation",
    "Data-Driven Insights",
    "Neural Networks",
    "Predictive Analytics",
    "Computer Vision",
    "Natural Language Processing"
  ];

  // Service modules with Lucide icons
  const modules = [
    { name: "AI Solutions", icon: Bot },
    { name: "ML Models", icon: Brain },
    { name: "Web Development", icon: Globe },
    { name: "Mobile Apps", icon: Smartphone },
    { name: "Cloud Services", icon: Cloud }
  ];
  
  const integrations = [
    { name: "GPT-4 API", icon: Sparkles },
    { name: "TensorFlow", icon: Cpu },
    { name: "AWS/Azure", icon: CloudLightning },
    { name: "Real-time Analytics", icon: BarChart3 }
  ];

  // Rotate dynamic words
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % dynamicWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full py-12 md:py-20 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden bg-background"
    >
      {/* Cosmic background pattern */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>

      {/* Gradient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full">
        <div className="w-full h-full opacity-10 bg-primary blur-[140px]"></div>
      </div>

      {/* Text content */}
      <div
        className={`relative z-10 max-w-5xl text-center space-y-6 transition-all duration-700 transform ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 text-primary">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            Transforming Businesses with AI & Innovation
            <Loader className="h-3 w-3 animate-spin text-primary" />
          </span>
        </div>

        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-balance text-foreground"
        >
          Build Smarter with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70 inline-block transition-all duration-500">
            {dynamicWords[currentWord]}
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed"
        >
          AutoStacks delivers cutting-edge <span className="font-semibold text-foreground">AI and Machine Learning solutions</span> that transform 
          businesses. From intelligent chatbots and predictive analytics to custom ML models and full-stack development, 
          we help companies leverage the power of AI to automate processes, gain insights, and accelerate growth.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-6 items-center"
        >
          <Button className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 text-base h-12 px-8 transition-all duration-200 min-h-[48px] shadow-lg hover:shadow-xl">
            Start Your AI Journey
          </Button>
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent hover:text-accent-foreground text-base h-12 px-8 transition-all duration-200 min-h-[48px]"
          >
            Explore AI Solutions
          </Button>
        </div>
      </div>
      
      {/* AI Impact Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
        <div className="text-center group cursor-pointer">
          <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">95%</div>
          <div className="text-sm text-muted-foreground">Automation Rate</div>
        </div>
        <div className="text-center group cursor-pointer">
          <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">10x</div>
          <div className="text-sm text-muted-foreground">Faster Processing</div>
        </div>
        <div className="text-center group cursor-pointer">
          <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">60%</div>
          <div className="text-sm text-muted-foreground">Cost Reduction</div>
        </div>
        <div className="text-center group cursor-pointer">
          <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">24/7</div>
          <div className="text-sm text-muted-foreground">AI Availability</div>
        </div>
      </div>
      
      {/* AI Use Cases */}
      <div className="mt-8 max-w-4xl mx-auto">
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            Intelligent Chatbots
          </span>
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            Predictive Analytics
          </span>
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            Computer Vision
          </span>
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            NLP Solutions
          </span>
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            Recommendation Systems
          </span>
          <span className="px-4 py-2 bg-muted/50 rounded-full text-sm text-muted-foreground border border-border">
            Fraud Detection
          </span>
        </div>
      </div>
      
      <TrustedBy />

      {/* Showcase UI (TaskBoard visual placeholder) */}
      <div
        className={`w-full max-w-7xl mt-12 z-10 transition-all duration-1000 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
        }`}
      >
        <div className="cosmic-glow relative rounded-xl overflow-hidden border border-border backdrop-blur-sm bg-card shadow-lg">
          {/* Dashboard Header */}
          <div className="bg-card backdrop-blur-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-4">
                <img 
                  src="/autostack-logo-dark-single.png" 
                  alt="AutoStacks" 
                  className="h-6 w-auto object-contain"
                />
                <div className="flex items-center gap-2">
                  <span className="text-foreground font-semibold text-lg">
                    AutoStacks
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">
                    AI Platform
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {/* User Avatar 1 */}
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 border-2 border-card flex items-center justify-center">
                    <span className="text-xs font-semibold text-white">JD</span>
                  </div>
                  {/* User Avatar 2 */}
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-card flex items-center justify-center">
                    <span className="text-xs font-semibold text-white">AS</span>
                  </div>
                  {/* User Avatar 3 */}
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500 to-green-600 border-2 border-card flex items-center justify-center">
                    <span className="text-xs font-semibold text-white">MK</span>
                  </div>
                  {/* More users indicator */}
                  <div className="h-8 w-8 rounded-full bg-muted border-2 border-card flex items-center justify-center">
                    <span className="text-xs font-medium text-foreground">+3</span>
                  </div>
                </div>

                <button className="h-8 px-3 rounded-md bg-muted hover:bg-muted/80 flex items-center justify-center text-foreground text-sm transition-colors">
                  Share
                </button>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="flex h-[600px] overflow-hidden">
              {/* Sidebar */}
              <div className="w-64 border-r border-border p-4 space-y-4 hidden md:block bg-card">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase font-semibold">
                    <Target className="w-4 h-4" />
                    <span>AI Services</span>
                  </div>
                  <div className="space-y-1">
                    {modules.map((mod) => (
                      <button
                        key={mod.name}
                        onClick={() => setSelectedModule(mod.name)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                          selectedModule === mod.name
                            ? "bg-gradient-to-r from-primary/20 to-primary/10 text-foreground font-medium border border-primary/30"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        }`}
                      >
                        <mod.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{mod.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase font-semibold">
                    <Zap className="w-4 h-4" />
                    <span>Technologies</span>
                  </div>
                  <div className="space-y-1">
                    {integrations.map((tech) => (
                      <button
                        key={tech.name}
                        onClick={() => setSelectedModule(tech.name)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                          selectedModule === tech.name
                            ? "bg-gradient-to-r from-accent/20 to-accent/10 text-foreground font-medium border border-accent/30"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        }`}
                      >
                        <tech.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm">{tech.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 p-4 bg-background overflow-hidden">
                <div className="flex items-center justify-between mb-6 min-w-0">
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                      {(() => {
                        const ModuleIcon = modules.find(m => m.name === selectedModule)?.icon || 
                                          integrations.find(t => t.name === selectedModule)?.icon || 
                                          BarChart3;
                        return <ModuleIcon className="w-5 h-5" />;
                      })()}
                    </div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {selectedModule} Projects
                    </h3>
                    <span className="text-xs bg-muted px-2.5 py-1 rounded-full text-muted-foreground font-medium">
                      12 active
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="h-8 px-3 rounded-md bg-foreground text-background flex items-center justify-center text-sm font-medium whitespace-nowrap">
                      New Project
                    </div>
                  </div>
                </div>

                {/* Task Board Demo */}
                <div className="overflow-hidden">
                  <TaskBoard activeModule={selectedModule} />{" "}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
