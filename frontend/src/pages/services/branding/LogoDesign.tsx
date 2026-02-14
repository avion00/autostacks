import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Sparkles, Eye, Target, CheckCircle } from "lucide-react";

const LogoDesign = () => {
  return (
    <SolutionTemplate
      title="Logo Design"
      subtitle="Branding · Visual Identity"
      description="Create a memorable logo that captures your brand essence. Professional logo design with multiple concepts, refinements, and delivery in all formats you'll ever need."
      heroImage="/assets/branding/logo-design.webp"
      benefits={[
        {
          icon: Eye,
          title: "Memorable Identity",
          description: "A distinctive logo that stands out and sticks in people's minds"
        },
        {
          icon: Target,
          title: "Strategic Design",
          description: "Logo aligned with your brand values and target audience"
        },
        {
          icon: CheckCircle,
          title: "Versatile Files",
          description: "All file formats for web, print, merchandise, and signage"
        }
      ]}
      features={[
        "3-5 unique logo concepts",
        "Unlimited revisions on selected concept",
        "Color and black & white versions",
        "Horizontal and vertical layouts",
        "Vector files (AI, EPS, SVG)",
        "High-resolution PNG and JPG",
        "Favicon and social media sizes",
        "Logo usage guidelines"
      ]}
      useCases={[
        {
          title: "Startup Branding",
          description: "Establish professional identity from day one"
        },
        {
          title: "Rebranding",
          description: "Modernize outdated logos while maintaining brand recognition"
        }
      ]}
      stats={[
        { value: "3-5", label: "Initial Concepts" },
        { value: "Unlimited", label: "Revisions" },
        { value: "All Formats", label: "File Delivery" },
        { value: "2 weeks", label: "Timeline" }
      ]}
    />
  );
};

export default LogoDesign;
