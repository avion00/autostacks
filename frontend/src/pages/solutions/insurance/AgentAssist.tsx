import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Headphones, Zap, TrendingUp, Brain } from "lucide-react";

const AgentAssist = () => {
  return (
    <SolutionTemplate
      title="Agent Assist AI"
      subtitle="Insurance · Real-time Support"
      description="Real-time AI assistance for insurance agents. Get instant recommendations, next-best actions, and information during customer interactions."
      heroImage="/assets/insurence.jpg"
      benefits={[
        {
          icon: Zap,
          title: "Faster Resolution",
          description: "Reduce average handle time by 40% with instant information retrieval"
        },
        {
          icon: TrendingUp,
          title: "Increase Sales",
          description: "AI suggests relevant cross-sell and upsell opportunities in context"
        },
        {
          icon: Brain,
          title: "Onboard Faster",
          description: "New agents perform like veterans with AI guidance"
        }
      ]}
      features={[
        "Real-time conversation transcription",
        "Context-aware information retrieval",
        "Next-best action recommendations",
        "Compliance and script adherence monitoring",
        "Cross-sell and upsell suggestions",
        "Automatic note-taking and summarization",
        "Knowledge base search",
        "Integration with CRM and policy systems"
      ]}
      useCases={[
        {
          title: "Sales Teams",
          description: "Provide agents with instant product information and competitive comparisons"
        },
        {
          title: "Claims Handlers",
          description: "Guide adjusters through complex claim processes with real-time assistance"
        }
      ]}
      stats={[
        { value: "40%", label: "Faster Handling" },
        { value: "25%", label: "Sales Increase" },
        { value: "4.7/5", label: "Agent Satisfaction" },
        { value: "50%", label: "Training Time Reduced" }
      ]}
    />
  );
};

export default AgentAssist;
