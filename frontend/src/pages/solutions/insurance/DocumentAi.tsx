import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileSearch, Zap, Target, Database } from "lucide-react";

const DocumentAi = () => {
  return (
    <SolutionTemplate
      title="Insurance Document AI"
      subtitle="Insurance · Document Processing"
      description="Extract, classify, and process insurance documents automatically. Handle applications, medical records, police reports, and more with 95%+ accuracy."
      heroImage="/assets/insurence.jpg"
      benefits={[
        {
          icon: Zap,
          title: "10x Faster Processing",
          description: "Automate document review and data extraction that takes humans hours"
        },
        {
          icon: Target,
          title: "95% Accuracy",
          description: "AI achieves human-level accuracy in document understanding and classification"
        },
        {
          icon: Database,
          title: "Structured Data",
          description: "Convert unstructured documents into searchable, actionable data"
        }
      ]}
      features={[
        "Automatic document classification (claims, policies, medical, legal)",
        "Data extraction from forms and free text",
        "Handwriting recognition",
        "Medical record parsing",
        "Police report analysis",
        "Fraud detection and red flags",
        "Multi-page document processing",
        "Integration with claims and underwriting systems"
      ]}
      useCases={[
        {
          title: "Underwriting",
          description: "Process applications and medical records quickly for faster policy issuance"
        },
        {
          title: "Claims Processing",
          description: "Extract key information from photos, police reports, and medical documents"
        }
      ]}
      stats={[
        { value: "90%", label: "Processing Time Saved" },
        { value: "95%+", label: "Extraction Accuracy" },
        { value: "100K+", label: "Documents/Day" },
        { value: "50%", label: "Cost Reduction" }
      ]}
    />
  );
};

export default DocumentAi;
