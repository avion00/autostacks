import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Type, Palette, Eye, FileText } from "lucide-react";

const Typography = () => {
  return (
    <SolutionTemplate
      title="Typography & Color Guidelines"
      subtitle="Branding · Design System"
      description="Define the visual language of your brand with curated typography and color palettes. Create a cohesive system that ensures consistency across all touchpoints."
      heroImage="/assets/unarranged/brand.jpg"
      benefits={[
        {
          icon: Type,
          title: "Professional Typography",
          description: "Font pairings that enhance readability and brand personality"
        },
        {
          icon: Palette,
          title: "Strategic Colors",
          description: "Color palettes that evoke emotion and differentiate your brand"
        },
        {
          icon: Eye,
          title: "Visual Consistency",
          description: "Clear guidelines ensure consistent application everywhere"
        }
      ]}
      features={[
        "Primary and secondary font selection",
        "Font pairing recommendations",
        "Typography scale and hierarchy",
        "Primary and secondary color palettes",
        "Color psychology and meaning",
        "Accessibility compliance (WCAG)",
        "Usage guidelines and examples",
        "Digital and print specifications"
      ]}
      useCases={[
        {
          title: "Brand Development",
          description: "Establish foundational visual elements for new brands"
        },
        {
          title: "Brand Refresh",
          description: "Update colors and typography while maintaining brand equity"
        }
      ]}
      stats={[
        { value: "2-3", label: "Font Families" },
        { value: "5-8", label: "Brand Colors" },
        { value: "WCAG AA", label: "Accessible" },
        { value: "1 week", label: "Timeline" }
      ]}
    />
  );
};

export default Typography;
