import React from "react";
import { Compass, Search, FileText, Rocket } from "lucide-react";

const AiConsultingProcess = () => {
  const steps = [
    {
      icon: Compass,
      number: "01",
      title: "Discovery & Assessment",
      description: "Deep dive into your business objectives, current capabilities, and AI opportunities"
    },
    {
      icon: Search,
      number: "02",
      title: "Strategy Development",
      description: "Create tailored AI strategy with prioritized use cases and implementation roadmap"
    },
    {
      icon: FileText,
      number: "03",
      title: "Planning & Design",
      description: "Define technical architecture, resource requirements, and success metrics"
    },
    {
      icon: Rocket,
      number: "04",
      title: "Execution Support",
      description: "Provide ongoing guidance during implementation and measure outcomes"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our Consulting Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A proven methodology to deliver AI strategies that drive results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="p-8 rounded-xl border bg-card hover:shadow-xl transition-all h-full">
                <div className="text-6xl font-bold text-primary/10 mb-4">
                  {step.number}
                </div>
                <step.icon className="w-12 h-12 mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiConsultingProcess;
