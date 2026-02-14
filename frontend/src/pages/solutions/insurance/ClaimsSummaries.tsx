import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileText, Zap, Target, Eye } from "lucide-react";

const ClaimsSummaries = () => {
  return (
    <SolutionTemplate
      title="AI Claims Summaries"
      subtitle="Insurance · Document AI"
      description="Automatically generate comprehensive claim summaries from notes, photos, and documents. Help adjusters make faster, better-informed decisions."
      heroImage="/assets/insurence.jpg"
      benefits={[
        {
          icon: Zap,
          title: "10x Faster Review",
          description: "Generate detailed summaries instantly instead of reading through hundreds of pages"
        },
        {
          icon: Target,
          title: "Capture Key Facts",
          description: "AI identifies critical information, timelines, and inconsistencies"
        },
        {
          icon: Eye,
          title: "Better Decisions",
          description: "Comprehensive view of all claim details improves settlement accuracy"
        }
      ]}
      features={[
        "Multi-document analysis and synthesis",
        "Timeline extraction and visualization",
        "Key event and fact identification",
        "Inconsistency detection",
        "Damage assessment summaries",
        "Medical report summarization",
        "Liability analysis",
        "Customizable summary templates"
      ]}
      useCases={[
        {
          title: "Complex Claims",
          description: "Summarize lengthy legal, medical, and investigation documents for faster adjudication"
        },
        {
          title: "Large Volume Claims",
          description: "Process catastrophe claims at scale with consistent quality"
        }
      ]}
      stats={[
        { value: "90%", label: "Time Savings" },
        { value: "< 1min", label: "Summary Generation" },
        { value: "98%", label: "Accuracy" },
        { value: "5x", label: "More Throughput" }
      ]}
    />
  );
};

export default ClaimsSummaries;
