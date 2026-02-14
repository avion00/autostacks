import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Layout, Zap, Shield, Database } from "lucide-react";

const Architecture = () => {
  return (
    <SolutionTemplate
      title="Architecture & UI Integration"
      subtitle="App Development · Foundation Phase"
      description="Design scalable application architecture and integrate beautiful UI. Build a solid technical foundation that supports growth and delivers an exceptional user experience."
      heroImage="/assets/unarranged/mobileapp-ai.jpg"
      benefits={[
        {
          icon: Zap,
          title: "Scalable Foundation",
          description: "Architecture that grows with your user base and feature set"
        },
        {
          icon: Shield,
          title: "Secure by Design",
          description: "Security best practices baked into the architecture"
        },
        {
          icon: Layout,
          title: "Beautiful UI",
          description: "Pixel-perfect implementation of designs with smooth interactions"
        }
      ]}
      features={[
        "System architecture design (MVVM, Clean Architecture)",
        "Technology stack selection",
        "Database schema design",
        "UI component implementation",
        "Navigation and routing setup",
        "State management configuration",
        "Offline functionality planning",
        "Performance optimization strategy"
      ]}
      useCases={[
        {
          title: "Native Mobile Apps",
          description: "iOS and Android apps with platform-specific optimizations"
        },
        {
          title: "Cross-Platform Apps",
          description: "React Native or Flutter apps with shared codebase"
        }
      ]}
      stats={[
        { value: "Native", label: "Performance" },
        { value: "60fps", label: "Smooth UI" },
        { value: "2-3 weeks", label: "Timeline" },
        { value: "100%", label: "Design Fidelity" }
      ]}
    />
  );
};

export default Architecture;
