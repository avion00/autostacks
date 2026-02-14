import React from "react";
import { Lightbulb, Map, Shield, Gauge, Database, Users } from "lucide-react";

const AiConsultingServices = () => {
  const services = [
    {
      icon: Lightbulb,
      title: "AI Readiness Assessment",
      description: "Evaluate your organization's AI maturity, data infrastructure, and readiness for transformation"
    },
    {
      icon: Map,
      title: "AI Strategy & Roadmap",
      description: "Develop comprehensive AI strategies with phased implementation plans and clear ROI projections"
    },
    {
      icon: Database,
      title: "Data Strategy & Governance",
      description: "Design data architectures and governance frameworks to power AI initiatives"
    },
    {
      icon: Shield,
      title: "AI Risk & Ethics",
      description: "Implement responsible AI practices, compliance frameworks, and risk mitigation strategies"
    },
    {
      icon: Gauge,
      title: "POC & Pilot Programs",
      description: "Validate AI concepts with proof-of-concept projects before full-scale deployment"
    },
    {
      icon: Users,
      title: "Change Management",
      description: "Guide organizational transformation with stakeholder alignment and adoption strategies"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our Consulting Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive support to guide your AI transformation from vision to reality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-xl border bg-card hover:shadow-xl transition-all hover:-translate-y-2"
            >
              <service.icon className="w-12 h-12 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AiConsultingServices;
