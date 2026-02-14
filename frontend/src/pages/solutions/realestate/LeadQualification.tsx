import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Target, Zap, TrendingUp, Users } from "lucide-react";

const LeadQualification = () => {
  return (
    <SolutionTemplate
      title="AI Lead Qualification"
      subtitle="Real Estate · Sales Automation"
      description="Automatically qualify and score real estate leads using AI. Prioritize hot prospects, nurture cold leads, and maximize agent productivity."
      heroImage="/assets/realestate.jpg"
      benefits={[
        {
          icon: Target,
          title: "Focus on Hot Leads",
          description: "AI scores leads based on behavior, intent, and demographics"
        },
        {
          icon: Zap,
          title: "Instant Engagement",
          description: "AI chatbots qualify leads 24/7 while they're actively searching"
        },
        {
          icon: TrendingUp,
          title: "30% More Conversions",
          description: "Proper lead routing and timing increases close rates dramatically"
        }
      ]}
      features={[
        "Real-time lead scoring and prioritization",
        "Automated lead qualification conversations",
        "Budget and timeline verification",
        "Property preference capture",
        "Mortgage pre-qualification checks",
        "Agent matching and routing",
        "CRM integration and enrichment",
        "Lead nurture campaign automation"
      ]}
      useCases={[
        {
          title: "Real Estate Brokerages",
          description: "Distribute qualified leads to the right agents based on specialty and availability"
        },
        {
          title: "Property Developers",
          description: "Qualify buyers for new construction projects and prioritize serious prospects"
        }
      ]}
      stats={[
        { value: "70%", label: "Lead Qualification Rate" },
        { value: "24/7", label: "Engagement" },
        { value: "30%", label: "Higher Conversion" },
        { value: "50%", label: "Agent Time Saved" }
      ]}
    />
  );
};

export default LeadQualification;
