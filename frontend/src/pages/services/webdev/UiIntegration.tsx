import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Layout, Smartphone, Zap, Eye } from "lucide-react";

const UiIntegration = () => {
  return (
    <SolutionTemplate
      title="UI Integration & Responsiveness"
      subtitle="Web Development · Frontend Phase"
      description="Transform designs into responsive, pixel-perfect web interfaces. Build with modern frameworks ensuring your site looks stunning on every device and screen size."
      heroImage="/assets/unarranged/web dev.jpg"
      benefits={[
        {
          icon: Layout,
          title: "Pixel-Perfect Implementation",
          description: "Faithful recreation of designs with attention to every detail"
        },
        {
          icon: Smartphone,
          title: "Mobile-First Responsive",
          description: "Flawless experience from smartphones to 4K displays"
        },
        {
          icon: Zap,
          title: "Lightning Fast",
          description: "Optimized code for instant page loads and smooth interactions"
        }
      ]}
      features={[
        "React, Next.js, or Vue.js development",
        "Responsive design implementation",
        "CSS animations and micro-interactions",
        "Cross-browser compatibility",
        "Accessibility (WCAG 2.1 AA compliance)",
        "Component-based architecture",
        "Progressive Web App (PWA) features",
        "Performance optimization"
      ]}
      useCases={[
        {
          title: "Corporate Websites",
          description: "Professional, conversion-focused websites that represent your brand"
        },
        {
          title: "Web Applications",
          description: "Complex single-page applications with rich interactivity"
        }
      ]}
      stats={[
        { value: "< 3s", label: "Page Load" },
        { value: "100", label: "Lighthouse Score" },
        { value: "All Devices", label: "Responsive" },
        { value: "AA", label: "Accessibility" }
      ]}
    />
  );
};

export default UiIntegration;
