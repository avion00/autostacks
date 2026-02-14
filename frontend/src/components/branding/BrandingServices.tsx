import React from "react";
import { FileText, Image, Package, Video, PenTool, Layers, Palette } from "lucide-react";

const BrandingServices = () => {
  const services = [
    {
      icon: PenTool,
      title: "Logo & Identity Design",
      description: "Custom logo creation with multiple concepts, refinements, and final files in all formats"
    },
    {
      icon: Palette,
      title: "Brand Style Guide",
      description: "Comprehensive guidelines covering colors, fonts, imagery, and brand voice"
    },
    {
      icon: FileText,
      title: "Marketing Collateral",
      description: "Business cards, letterheads, brochures, and presentation templates"
    },
    {
      icon: Image,
      title: "Social Media Branding",
      description: "Profile graphics, cover images, and templates for consistent social presence"
    },
    {
      icon: Package,
      title: "Packaging Design",
      description: "Product packaging that captures attention and communicates brand values"
    },
    {
      icon: Layers,
      title: "Brand Architecture",
      description: "Multi-brand strategies and sub-brand development for growing companies"
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our Branding Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From concept to execution, we deliver everything you need to establish a strong brand presence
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

export default BrandingServices;
