import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { MessageSquare, Users, Target, FileText } from "lucide-react";

const BrandVoice = () => {
  return (
    <SolutionTemplate
      title="Brand Voice Development"
      subtitle="Branding · Messaging Strategy"
      description="Define how your brand communicates. Develop a distinctive brand voice that resonates with your audience and creates authentic connections across all channels."
      heroImage="/assets/unarranged/branding-coke.jpg"
      benefits={[
        {
          icon: MessageSquare,
          title: "Consistent Messaging",
          description: "Clear voice guidelines ensure everyone communicates on-brand"
        },
        {
          icon: Users,
          title: "Audience Connection",
          description: "Voice that resonates with your target customers' values"
        },
        {
          icon: Target,
          title: "Differentiation",
          description: "Stand out from competitors with unique communication style"
        }
      ]}
      features={[
        "Brand personality definition",
        "Tone of voice guidelines",
        "Messaging pillars and key themes",
        "Do's and don'ts examples",
        "Channel-specific adaptations",
        "Writing style guide",
        "Sample copy and templates",
        "Team training workshop"
      ]}
      useCases={[
        {
          title: "Content Marketing",
          description: "Ensure consistent voice across blog posts, social media, and emails"
        },
        {
          title: "Customer Communication",
          description: "Train support teams to communicate in authentic brand voice"
        }
      ]}
      stats={[
        { value: "3-5", label: "Voice Attributes" },
        { value: "20+", label: "Copy Examples" },
        { value: "All Channels", label: "Coverage" },
        { value: "1-2 weeks", label: "Timeline" }
      ]}
    />
  );
};

export default BrandVoice;
