import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileText, Zap, DollarSign, Target } from "lucide-react";

const MedicalCoding = () => {
  return (
    <SolutionTemplate
      title="Medical Coding Assistant"
      subtitle="Healthcare · AI Automation"
      description="Automate medical coding with AI. Extract diagnoses, procedures, and codes from clinical notes with 98% accuracy, reducing coding time and billing delays."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Zap,
          title: "5x Faster Coding",
          description: "Reduce coding time from hours to minutes per patient encounter"
        },
        {
          icon: DollarSign,
          title: "Improve Revenue",
          description: "Capture all billable services and reduce claim denials by 40%"
        },
        {
          icon: Target,
          title: "98% Accuracy",
          description: "AI ensures ICD-10, CPT, and HCPCS codes are accurate and compliant"
        }
      ]}
      features={[
        "Automatic ICD-10, CPT, and HCPCS code suggestion",
        "Clinical note analysis and information extraction",
        "HCC risk adjustment coding",
        "Compliance checking and validation",
        "Integration with EHR systems",
        "Real-time coding suggestions",
        "Denial prediction and prevention",
        "Audit trail and documentation"
      ]}
      useCases={[
        {
          title: "Hospitals & Health Systems",
          description: "Process thousands of encounters daily with consistent, accurate coding"
        },
        {
          title: "Medical Billing Companies",
          description: "Scale operations without proportionally increasing coding staff"
        }
      ]}
      stats={[
        { value: "80%", label: "Time Savings" },
        { value: "98%", label: "Coding Accuracy" },
        { value: "40%", label: "Fewer Denials" },
        { value: "$500K+", label: "Annual Savings" }
      ]}
    />
  );
};

export default MedicalCoding;
