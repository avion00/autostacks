import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Package, Code, Zap, Users } from "lucide-react";

const DesignSystem = () => {
  return (
    <SolutionTemplate
      title="Design System & Handoff"
      subtitle="UI/UX Design · Delivery Phase"
      description="Comprehensive design system and developer handoff. Ensure seamless implementation with documented components, specs, and assets that developers love."
      heroImage="/assets/ui-ux/e-commerce-experience.png"
      benefits={[
        {
          icon: Package,
          title: "Reusable Components",
          description: "Build once, use everywhere. Consistent UI across your entire product"
        },
        {
          icon: Zap,
          title: "Faster Development",
          description: "Developers can implement designs 3x faster with clear documentation"
        },
        {
          icon: Users,
          title: "Designer-Dev Collaboration",
          description: "Reduce back-and-forth with comprehensive specs and assets"
        }
      ]}
      features={[
        "Component library documentation",
        "Design tokens (colors, typography, spacing)",
        "Responsive grid system",
        "Interactive component examples",
        "CSS/code snippets",
        "Asset export in all formats",
        "Animation and interaction specs",
        "Developer handoff sessions"
      ]}
      useCases={[
        {
          title: "Product Teams",
          description: "Maintain design consistency as your product and team scales"
        },
        {
          title: "White Label Products",
          description: "Easy theming and customization with well-structured design tokens"
        }
      ]}
      stats={[
        { value: "50+", label: "Components" },
        { value: "100%", label: "Documented" },
        { value: "Figma + Docs", label: "Deliverables" },
        { value: "3x", label: "Faster Dev" }
      ]}
    />
  );
};

export default DesignSystem;
