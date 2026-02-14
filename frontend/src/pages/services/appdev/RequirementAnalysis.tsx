import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileSearch, Target, Users, CheckCircle } from "lucide-react";

const RequirementAnalysis = () => {
  return (
    <SolutionTemplate
      title="Requirement Analysis"
      subtitle="App Development · Discovery Phase"
      description="Comprehensive requirement gathering and analysis to ensure we build exactly what you need. Define features, user stories, and technical specifications before a single line of code."
      heroImage="/assets/unarranged/mobile app.jpg"
      benefits={[
        {
          icon: Target,
          title: "Crystal Clear Scope",
          description: "Document every feature and requirement to avoid scope creep"
        },
        {
          icon: Users,
          title: "Stakeholder Alignment",
          description: "Get everyone on the same page before development starts"
        },
        {
          icon: CheckCircle,
          title: "Accurate Estimates",
          description: "Detailed requirements lead to precise timelines and budgets"
        }
      ]}
      features={[
        "Stakeholder interviews and workshops",
        "User story mapping",
        "Feature prioritization (MoSCoW method)",
        "Technical feasibility analysis",
        "Third-party integration planning",
        "Functional specification document",
        "Non-functional requirements (performance, security)",
        "Project timeline and milestone definition"
      ]}
      useCases={[
        {
          title: "Complex Applications",
          description: "Break down intricate requirements into manageable development phases"
        },
        {
          title: "MVP Development",
          description: "Identify core features to launch quickly and validate market fit"
        }
      ]}
      stats={[
        { value: "50+", label: "User Stories" },
        { value: "100%", label: "Documented" },
        { value: "1-2 weeks", label: "Timeline" },
        { value: "10+", label: "Stakeholder Sessions" }
      ]}
    />
  );
};

export default RequirementAnalysis;
