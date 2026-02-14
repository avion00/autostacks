import React from "react";
import { Search, Lightbulb, Pencil, CheckCircle } from "lucide-react";

const BrandingProcess = () => {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Discovery & Research",
      description: "We dive deep into your business, industry, competitors, and target audience to understand what makes you unique."
    },
    {
      icon: Lightbulb,
      number: "02",
      title: "Strategy Development",
      description: "We develop your brand positioning, messaging framework, and visual direction that aligns with your business goals."
    },
    {
      icon: Pencil,
      number: "03",
      title: "Design & Creation",
      description: "Our designers bring your brand to life with multiple concepts, iterative refinements, and final deliverables."
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Launch & Support",
      description: "We provide comprehensive brand guidelines and support to ensure consistent implementation across all channels."
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our Branding Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A structured approach to creating brands that last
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

export default BrandingProcess;
