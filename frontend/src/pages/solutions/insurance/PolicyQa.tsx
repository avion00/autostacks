import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { HelpCircle, Clock, Users, CheckCircle } from "lucide-react";

const PolicyQa = () => {
  return (
    <SolutionTemplate
      title="Policy Q&A Assistant"
      subtitle="Insurance · Conversational AI"
      description="AI assistant that answers policyholder questions about coverage, claims, and benefits. Provide instant, accurate responses 24/7."
      heroImage="/assets/insurence.jpg"
      benefits={[
        {
          icon: Clock,
          title: "Instant Answers",
          description: "Respond to policy questions in seconds, not hours or days"
        },
        {
          icon: Users,
          title: "Scale Support",
          description: "Handle 10x more inquiries without increasing staff"
        },
        {
          icon: CheckCircle,
          title: "Accurate Information",
          description: "AI references actual policy documents for precise answers"
        }
      ]}
      features={[
        "Natural language policy question answering",
        "Coverage verification and explanation",
        "Deductible and limit information",
        "Claims process guidance",
        "Endorsement and rider details",
        "Multi-policy support",
        "Premium and billing inquiries",
        "Document reference and citation"
      ]}
      useCases={[
        {
          title: "Customer Service Teams",
          description: "Empower agents with instant policy information lookup"
        },
        {
          title: "Policyholder Self-Service",
          description: "Enable customers to find answers independently without calling"
        }
      ]}
      stats={[
        { value: "75%", label: "Inquiries Automated" },
        { value: "< 10s", label: "Response Time" },
        { value: "4.6/5", label: "User Rating" },
        { value: "55%", label: "Call Reduction" }
      ]}
    />
  );
};

export default PolicyQa;
