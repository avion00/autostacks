import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Users, Target, Brain, FileText } from "lucide-react";

const UserResearch = () => {
  return (
    <SolutionTemplate
      title="User Research & Personas"
      subtitle="UI/UX Design · Discovery Phase"
      description="Deep dive into user behavior, needs, and pain points. Create data-driven personas that guide design decisions and ensure your product resonates with your target audience."
      heroImage="/assets/unarranged/design-panning, discussing.jpg"
      benefits={[
        {
          icon: Target,
          title: "Know Your Users",
          description: "Understand who your users are, what they need, and how they behave"
        },
        {
          icon: Brain,
          title: "Data-Driven Decisions",
          description: "Base design choices on real insights, not assumptions"
        },
        {
          icon: FileText,
          title: "Clear Direction",
          description: "Personas provide a north star for all design and development decisions"
        }
      ]}
      features={[
        "User interviews and surveys",
        "Behavioral analysis and observation",
        "Competitive analysis",
        "Journey mapping",
        "Persona development with demographics, goals, and pain points",
        "User segmentation and prioritization",
        "Empathy maps and scenario building",
        "Research documentation and presentation"
      ]}
      useCases={[
        {
          title: "New Product Development",
          description: "Understand market needs before building to ensure product-market fit"
        },
        {
          title: "Product Redesign",
          description: "Identify pain points in existing products and validate improvement opportunities"
        }
      ]}
      stats={[
        { value: "15-20", label: "User Interviews" },
        { value: "3-5", label: "Personas Created" },
        { value: "100+", label: "Survey Responses" },
        { value: "2 weeks", label: "Timeline" }
      ]}
    />
  );
};

export default UserResearch;
