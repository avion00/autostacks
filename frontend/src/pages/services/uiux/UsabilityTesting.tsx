import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Users, Target, TrendingUp, AlertCircle } from "lucide-react";

const UsabilityTesting = () => {
  return (
    <SolutionTemplate
      title="Usability Testing"
      subtitle="UI/UX Design · Validation Phase"
      description="Validate your designs with real users through comprehensive usability testing. Identify issues, gather feedback, and ensure your product is intuitive before launch."
      heroImage="/assets/ui-ux/mobile-ui-ux.png"
      benefits={[
        {
          icon: Target,
          title: "Find Issues Early",
          description: "Discover usability problems before they become expensive to fix"
        },
        {
          icon: Users,
          title: "Real User Feedback",
          description: "Get insights from actual users, not just assumptions"
        },
        {
          icon: TrendingUp,
          title: "Improve Conversions",
          description: "Remove friction points that prevent users from completing goals"
        }
      ]}
      features={[
        "Moderated and unmoderated testing",
        "Task-based scenario testing",
        "Think-aloud protocol",
        "A/B testing for design variations",
        "Heatmaps and click tracking",
        "Video recordings and session analysis",
        "Detailed findings report with recommendations",
        "Iterative testing cycles"
      ]}
      useCases={[
        {
          title: "Pre-Launch Validation",
          description: "Ensure your product is ready for market with comprehensive testing"
        },
        {
          title: "Continuous Improvement",
          description: "Regularly test features to optimize user experience"
        }
      ]}
      stats={[
        { value: "8-12", label: "Test Participants" },
        { value: "5-8", label: "Key Tasks" },
        { value: "1 week", label: "Timeline" },
        { value: "20+", label: "Issues Found" }
      ]}
    />
  );
};

export default UsabilityTesting;
