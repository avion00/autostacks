import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Rocket, CheckCircle, Star, TrendingUp } from "lucide-react";

const StoreDeployment = () => {
  return (
    <SolutionTemplate
      title="Play Store / App Store Deployment"
      subtitle="App Development · Launch Phase"
      description="Expert guidance through app store submission and launch. Handle all compliance, create compelling store listings, and ensure successful approval on first submission."
      heroImage="/assets/unarranged/mbw.jpg"
      benefits={[
        {
          icon: Rocket,
          title: "Smooth Launch",
          description: "Navigate store requirements and approval processes with ease"
        },
        {
          icon: Star,
          title: "Optimized Listings",
          description: "Compelling screenshots and descriptions that drive downloads"
        },
        {
          icon: CheckCircle,
          title: "First-Time Approval",
          description: "Our experience ensures you pass review on the first try"
        }
      ]}
      features={[
        "App Store Connect and Google Play Console setup",
        "Store listing optimization (ASO)",
        "Screenshots and promotional graphics",
        "App description and keywords",
        "Privacy policy and terms of service",
        "Beta testing via TestFlight and Google Play",
        "Compliance with store guidelines",
        "Post-launch monitoring and support"
      ]}
      useCases={[
        {
          title: "First-Time Publishers",
          description: "Expert guidance through the entire store submission process"
        },
        {
          title: "Ongoing Updates",
          description: "Manage releases, changelogs, and version updates"
        }
      ]}
      stats={[
        { value: "95%", label: "First-Time Approval" },
        { value: "2-7 days", label: "Review Time" },
        { value: "ASO", label: "Optimized" },
        { value: "100%", label: "Compliant" }
      ]}
    />
  );
};

export default StoreDeployment;
