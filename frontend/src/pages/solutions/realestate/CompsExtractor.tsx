import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { BarChart, Target, Zap, TrendingUp } from "lucide-react";

const CompsExtractor = () => {
  return (
    <SolutionTemplate
      title="Comps Extractor AI"
      subtitle="Real Estate · Market Analysis"
      description="Automatically extract and analyze comparable properties for accurate valuations. AI finds the best comps and generates professional CMA reports."
      heroImage="/assets/realestate.jpg"
      benefits={[
        {
          icon: Zap,
          title: "Instant CMAs",
          description: "Generate comparative market analysis reports in minutes, not hours"
        },
        {
          icon: Target,
          title: "Better Accuracy",
          description: "AI considers more factors than traditional comps analysis"
        },
        {
          icon: TrendingUp,
          title: "Win More Listings",
          description: "Impress sellers with data-driven, professional valuations"
        }
      ]}
      features={[
        "Automatic comparable property identification",
        "Multi-factor similarity analysis",
        "Market trend analysis",
        "Adjustment calculations",
        "Professional CMA report generation",
        "MLS data integration",
        "Neighborhood analysis",
        "Price recommendation with confidence scores"
      ]}
      useCases={[
        {
          title: "Listing Agents",
          description: "Create accurate pricing recommendations to win listing presentations"
        },
        {
          title: "Appraisers",
          description: "Streamline comp selection and adjustment calculations for valuations"
        }
      ]}
      stats={[
        { value: "90%", label: "Faster Analysis" },
        { value: "15+", label: "Factors Analyzed" },
        { value: "5min", label: "CMA Generation" },
        { value: "95%", label: "Price Accuracy" }
      ]}
    />
  );
};

export default CompsExtractor;
