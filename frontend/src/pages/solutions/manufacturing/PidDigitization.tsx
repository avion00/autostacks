import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileText, Zap, Database, CheckCircle } from "lucide-react";

const PidDigitization = () => {
  return (
    <SolutionTemplate
      title="P&ID Digitization"
      subtitle="Manufacturing · Document AI"
      description="Convert paper P&ID drawings to digital data automatically. Extract equipment, instruments, piping, and connections with AI-powered recognition."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: FileText,
          title: "Digitize Legacy Drawings",
          description: "Convert decades of paper drawings to searchable digital format"
        },
        {
          icon: Database,
          title: "Structured Data",
          description: "Extract all components, tags, and connections into structured databases"
        },
        {
          icon: Zap,
          title: "10x Faster",
          description: "Process P&IDs in minutes instead of days of manual work"
        }
      ]}
      features={[
        "Symbol and equipment recognition",
        "Instrument tag extraction",
        "Piping and connection identification",
        "Specification and note capture",
        "Multi-page drawing processing",
        "Export to CAD, database, or asset management systems",
        "Validation and quality checks",
        "Support for aged and degraded drawings"
      ]}
      useCases={[
        {
          title: "Oil & Gas Plants",
          description: "Digitize thousands of P&IDs for maintenance planning and digital twin creation"
        },
        {
          title: "Chemical Processing",
          description: "Create searchable databases of process equipment for safety and compliance"
        }
      ]}
      stats={[
        { value: "90%", label: "Time Savings" },
        { value: "1000+", label: "Drawings/Day" },
        { value: "95%", label: "Accuracy" },
        { value: "50+", label: "Symbol Types" }
      ]}
    />
  );
};

export default PidDigitization;
