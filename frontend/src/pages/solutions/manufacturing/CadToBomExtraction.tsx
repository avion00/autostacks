import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileSearch, Zap, Target, TrendingDown } from "lucide-react";

const CadToBomExtraction = () => {
  return (
    <SolutionTemplate
      title="CAD to BOM Extraction"
      subtitle="Manufacturing · AI Automation"
      description="Automatically extract Bill of Materials from CAD drawings using advanced AI. Eliminate manual data entry, reduce errors, and accelerate your procurement process."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Zap,
          title: "80% Faster Processing",
          description: "Extract BOM data from CAD files in minutes instead of hours or days"
        },
        {
          icon: Target,
          title: "99% Accuracy",
          description: "AI-powered recognition ensures precise part identification and specifications"
        },
        {
          icon: TrendingDown,
          title: "Reduce Errors",
          description: "Eliminate manual transcription mistakes that lead to costly production issues"
        }
      ]}
      features={[
        "Support for all major CAD formats (AutoCAD, SolidWorks, CATIA)",
        "Intelligent part recognition and classification",
        "Automatic material and specification extraction",
        "Integration with ERP and PLM systems",
        "Bulk processing for large projects",
        "Custom rules and validation workflows",
        "Version control and change tracking",
        "Export to Excel, CSV, or direct ERP import"
      ]}
      useCases={[
        {
          title: "Manufacturing Companies",
          description: "Process thousands of CAD drawings quickly to generate accurate BOMs for production planning"
        },
        {
          title: "Engineering Firms",
          description: "Streamline quotation process by rapidly extracting material requirements from client drawings"
        }
      ]}
      stats={[
        { value: "10x", label: "Faster BOM Creation" },
        { value: "95%", label: "Time Savings" },
        { value: "99.5%", label: "Accuracy Rate" },
        { value: "50+", label: "File Formats Supported" }
      ]}
    />
  );
};

export default CadToBomExtraction;
