import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Layout, Zap, Users, CheckCircle } from "lucide-react";

const Wireframing = () => {
  return (
    <SolutionTemplate
      title="Wireframing & Low-Fidelity Mockups"
      subtitle="UI/UX Design · Structure Phase"
      description="Create the blueprint of your product with wireframes and low-fidelity mockups. Define information architecture, user flows, and core functionality before investing in visual design."
      heroImage="/assets/unarranged/design.jpg"
      benefits={[
        {
          icon: Zap,
          title: "Fast Iteration",
          description: "Quickly test and refine layouts without costly design changes"
        },
        {
          icon: Users,
          title: "Stakeholder Alignment",
          description: "Get buy-in on structure and functionality early in the process"
        },
        {
          icon: CheckCircle,
          title: "Validate Ideas",
          description: "Test concepts with users before committing to detailed design"
        }
      ]}
      features={[
        "Information architecture definition",
        "User flow diagrams",
        "Low-fidelity wireframes for all key screens",
        "Interactive clickable prototypes",
        "Navigation structure planning",
        "Content hierarchy definition",
        "Responsive layout planning",
        "Annotation and documentation"
      ]}
      useCases={[
        {
          title: "Complex Applications",
          description: "Map out intricate workflows and ensure logical information architecture"
        },
        {
          title: "Multi-stakeholder Projects",
          description: "Align diverse teams on structure before visual design begins"
        }
      ]}
      stats={[
        { value: "20-30", label: "Wireframes" },
        { value: "5-8", label: "User Flows" },
        { value: "1 week", label: "Timeline" },
        { value: "3-5", label: "Iterations" }
      ]}
    />
  );
};

export default Wireframing;
