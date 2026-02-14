import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Palette, Sparkles, Layers, Eye } from "lucide-react";

const HighFidelity = () => {
  return (
    <SolutionTemplate
      title="High-Fidelity Prototypes (Figma)"
      subtitle="UI/UX Design · Visual Design Phase"
      description="Transform wireframes into pixel-perfect, interactive prototypes in Figma. Create beautiful, branded designs that bring your product vision to life with full interactivity."
      heroImage="/assets/ui-ux/saas-dashboard.png"
      benefits={[
        {
          icon: Palette,
          title: "Stunning Visuals",
          description: "Beautiful, on-brand designs that captivate users and stakeholders"
        },
        {
          icon: Sparkles,
          title: "Full Interactivity",
          description: "Experience the product before development with interactive prototypes"
        },
        {
          icon: Layers,
          title: "Design System",
          description: "Reusable components ensure consistency and speed up development"
        }
      ]}
      features={[
        "Pixel-perfect UI design in Figma",
        "Complete design system with components",
        "Color palette and typography definition",
        "Icon set and illustration style",
        "Interactive prototype with animations",
        "Responsive design for all screen sizes",
        "Dark mode and theme variations",
        "Developer handoff with specs and assets"
      ]}
      useCases={[
        {
          title: "Investor Presentations",
          description: "Impressive prototypes that help secure funding and partnerships"
        },
        {
          title: "User Testing",
          description: "Validate designs with users before development begins"
        }
      ]}
      stats={[
        { value: "30-50", label: "Screens Designed" },
        { value: "100+", label: "Components" },
        { value: "2-3 weeks", label: "Timeline" },
        { value: "Figma", label: "Platform" }
      ]}
    />
  );
};

export default HighFidelity;
