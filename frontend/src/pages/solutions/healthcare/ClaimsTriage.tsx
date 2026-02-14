import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Filter, Clock, TrendingUp, AlertCircle } from "lucide-react";

const ClaimsTriage = () => {
  return (
    <SolutionTemplate
      title="AI Claims Triage"
      subtitle="Healthcare · Intelligent Automation"
      description="Automatically prioritize and route medical claims using AI. Identify high-risk claims, detect errors, and accelerate processing for faster reimbursement."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Clock,
          title: "Faster Processing",
          description: "Reduce claim processing time by 60% through intelligent automation"
        },
        {
          icon: AlertCircle,
          title: "Identify Issues Early",
          description: "Detect potential denials and errors before submission"
        },
        {
          icon: TrendingUp,
          title: "Optimize Workflow",
          description: "Route claims to appropriate reviewers based on complexity and risk"
        }
      ]}
      features={[
        "Automatic claim prioritization by value and complexity",
        "Error detection and correction suggestions",
        "Denial risk scoring",
        "Smart routing to appropriate staff",
        "Missing information identification",
        "Duplicate claim detection",
        "Integration with claims management systems",
        "Real-time status tracking and reporting"
      ]}
      useCases={[
        {
          title: "Health Insurance Payers",
          description: "Process high volumes of claims efficiently while maintaining quality"
        },
        {
          title: "Healthcare Providers",
          description: "Ensure clean claims submission and reduce revenue cycle time"
        }
      ]}
      stats={[
        { value: "60%", label: "Faster Processing" },
        { value: "85%", label: "Auto-adjudication" },
        { value: "30%", label: "Fewer Denials" },
        { value: "50K+", label: "Claims/Day" }
      ]}
    />
  );
};

export default ClaimsTriage;
