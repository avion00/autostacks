import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Search, FileText, Zap, Shield } from "lucide-react";

const DocumentSearchHealthcare = () => {
  return (
    <SolutionTemplate
      title="Healthcare Document Search"
      subtitle="Healthcare · Intelligent Search"
      description="Find clinical information instantly across patient records, research, and guidelines. HIPAA-compliant AI search understands medical terminology and context."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Search,
          title: "Instant Clinical Information",
          description: "Find patient history, test results, and notes in seconds"
        },
        {
          icon: Zap,
          title: "Save Clinician Time",
          description: "Reduce time spent searching records by 75%"
        },
        {
          icon: Shield,
          title: "HIPAA Compliant",
          description: "Enterprise-grade security with full audit trails"
        }
      ]}
      features={[
        "Search across EHR, PACS, and document repositories",
        "Medical terminology understanding",
        "Natural language queries",
        "Image and radiology search",
        "Patient timeline visualization",
        "Cross-patient analysis (de-identified)",
        "Integration with Epic, Cerner, and other EHRs",
        "Mobile access for point-of-care"
      ]}
      useCases={[
        {
          title: "Physicians & Clinicians",
          description: "Quick access to patient history and relevant clinical information during consultations"
        },
        {
          title: "Clinical Research",
          description: "Find eligible patients and analyze treatment outcomes across populations"
        }
      ]}
      stats={[
        { value: "75%", label: "Time Saved" },
        { value: "1M+", label: "Patient Records" },
        { value: "< 1s", label: "Search Speed" },
        { value: "100%", label: "HIPAA Compliant" }
      ]}
    />
  );
};

export default DocumentSearchHealthcare;
