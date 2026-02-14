import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileText, Printer, Mail, Briefcase } from "lucide-react";

const MarketingCollateral = () => {
  return (
    <SolutionTemplate
      title="Marketing Collateral Design"
      subtitle="Branding · Brand Applications"
      description="Professional marketing materials that bring your brand to life. From business cards to brochures, create cohesive collateral that makes a lasting impression."
      heroImage="/assets/branding/branding-bag.png"
      benefits={[
        {
          icon: FileText,
          title: "Professional Materials",
          description: "Polished designs that reflect your brand's quality and values"
        },
        {
          icon: Briefcase,
          title: "Complete Suite",
          description: "All essential materials for sales, events, and daily operations"
        },
        {
          icon: Printer,
          title: "Print-Ready Files",
          description: "Files prepared to spec for perfect printing every time"
        }
      ]}
      features={[
        "Business cards and stationery",
        "Letterheads and envelopes",
        "Brochures and flyers",
        "Presentation templates",
        "Email signatures",
        "Trade show materials",
        "Product catalogs",
        "Print specifications and vendor coordination"
      ]}
      useCases={[
        {
          title: "B2B Sales",
          description: "Professional leave-behinds and presentation materials"
        },
        {
          title: "Events & Trade Shows",
          description: "Eye-catching materials that attract booth visitors"
        }
      ]}
      stats={[
        { value: "10+", label: "Material Types" },
        { value: "Print Ready", label: "File Specs" },
        { value: "Brand Aligned", label: "Design" },
        { value: "2 weeks", label: "Timeline" }
      ]}
    />
  );
};

export default MarketingCollateral;
