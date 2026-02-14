import React from "react";
import { ShoppingCart, Building2, GraduationCap, Heart, TrendingUp, Users } from "lucide-react";

const WebDevUseCases = () => {
  const useCases = [
    {
      icon: ShoppingCart,
      title: "E-Commerce Platforms",
      description: "Full-featured online stores with payment integration, inventory management, and customer analytics"
    },
    {
      icon: Building2,
      title: "Corporate Websites",
      description: "Professional business websites that establish credibility and drive conversions"
    },
    {
      icon: GraduationCap,
      title: "Educational Portals",
      description: "Interactive learning management systems with course management and student tracking"
    },
    {
      icon: Heart,
      title: "Healthcare Platforms",
      description: "HIPAA-compliant patient portals and telemedicine solutions"
    },
    {
      icon: TrendingUp,
      title: "SaaS Applications",
      description: "Scalable software-as-a-service platforms with subscription management"
    },
    {
      icon: Users,
      title: "Social Platforms",
      description: "Community-driven websites with user profiles, messaging, and content sharing"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Web Solutions for Every Industry
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our versatile web development expertise spans across multiple industries and use cases
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border bg-card hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <useCase.icon className="w-12 h-12 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WebDevUseCases;
