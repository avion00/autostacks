import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Search, FileText, Zap, Home } from "lucide-react";

const PropertyDocSearch = () => {
  return (
    <SolutionTemplate
      title="Property Document Search"
      subtitle="Real Estate · Intelligent Search"
      description="Find information instantly across property documents, contracts, and records. AI-powered search understands real estate terminology and context."
      heroImage="/assets/realestate.jpg"
      benefits={[
        {
          icon: Search,
          title: "Instant Information",
          description: "Find clauses, restrictions, and details in seconds across thousands of documents"
        },
        {
          icon: Zap,
          title: "Save Hours Daily",
          description: "Reduce time spent searching property records by 80%"
        },
        {
          icon: Home,
          title: "Better Due Diligence",
          description: "Comprehensive search ensures no critical information is missed"
        }
      ]}
      features={[
        "Search across deeds, titles, contracts, inspections",
        "Natural language queries",
        "Clause and restriction identification",
        "Historical record access",
        "Zoning and permit information",
        "Comparable property search",
        "Document version tracking",
        "Integration with title and property management systems"
      ]}
      useCases={[
        {
          title: "Title Companies",
          description: "Quickly research property history and identify potential title issues"
        },
        {
          title: "Commercial Real Estate",
          description: "Review lease agreements, easements, and restrictions for large portfolios"
        }
      ]}
      stats={[
        { value: "80%", label: "Time Savings" },
        { value: "< 5s", label: "Search Speed" },
        { value: "10K+", label: "Documents" },
        { value: "98%", label: "Accuracy" }
      ]}
    />
  );
};

export default PropertyDocSearch;
