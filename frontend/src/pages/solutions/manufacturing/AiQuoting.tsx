import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Calculator, Clock, Target, TrendingUp } from "lucide-react";

const AiQuoting = () => {
  return (
    <SolutionTemplate
      title="AI Quoting & Estimation"
      subtitle="Manufacturing · Intelligent Automation"
      description="Generate accurate manufacturing quotes in seconds with AI. Analyze drawings, calculate costs, and create professional proposals automatically."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Clock,
          title: "10x Faster Quotes",
          description: "Reduce quote generation time from hours to minutes with automated calculations"
        },
        {
          icon: Target,
          title: "Accurate Pricing",
          description: "AI analyzes historical data to ensure competitive yet profitable pricing"
        },
        {
          icon: TrendingUp,
          title: "Win More Bids",
          description: "Respond to RFQs faster and with more confidence to increase win rates"
        }
      ]}
      features={[
        "Automatic drawing analysis and part recognition",
        "Material and labor cost calculation",
        "Machine time and operation estimation",
        "Overhead and margin optimization",
        "Multi-process quotation (machining, fabrication, assembly)",
        "Historical cost database integration",
        "Professional quote document generation",
        "Version tracking and comparison"
      ]}
      useCases={[
        {
          title: "Job Shops",
          description: "Quickly respond to custom part requests with accurate quotes based on drawing analysis"
        },
        {
          title: "Contract Manufacturers",
          description: "Handle high volumes of RFQs efficiently while maintaining pricing accuracy"
        }
      ]}
      stats={[
        { value: "90%", label: "Time Savings" },
        { value: "15%", label: "Margin Improvement" },
        { value: "3x", label: "More Quotes" },
        { value: "98%", label: "Accuracy Rate" }
      ]}
    />
  );
};

export default AiQuoting;
