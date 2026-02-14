import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Search, FileText, Zap, Brain } from "lucide-react";

const DocumentSearch = () => {
  return (
    <SolutionTemplate
      title="AI Document Search"
      subtitle="Manufacturing · Intelligent Search"
      description="Find information instantly across thousands of technical documents. AI-powered semantic search understands context and delivers precise answers."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Search,
          title: "Instant Access",
          description: "Find critical information in seconds instead of hours of manual searching"
        },
        {
          icon: Brain,
          title: "Semantic Understanding",
          description: "Search by meaning, not just keywords. AI understands technical context"
        },
        {
          icon: Zap,
          title: "Boost Productivity",
          description: "Engineers and operators spend 80% less time looking for information"
        }
      ]}
      features={[
        "Search across PDFs, CAD files, specifications, manuals",
        "Natural language query processing",
        "Technical drawing and image search",
        "Part number and specification lookup",
        "Version-aware search",
        "Access control and permissions",
        "Answer extraction from documents",
        "Related document recommendations"
      ]}
      useCases={[
        {
          title: "Engineering Teams",
          description: "Quickly find design specifications, standards, and historical project data"
        },
        {
          title: "Maintenance & Operations",
          description: "Access equipment manuals, SOPs, and troubleshooting guides instantly"
        }
      ]}
      stats={[
        { value: "10x", label: "Faster Search" },
        { value: "1M+", label: "Documents" },
        { value: "95%", label: "Accuracy" },
        { value: "80%", label: "Time Saved" }
      ]}
    />
  );
};

export default DocumentSearch;
