import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Share2, Image, Eye, TrendingUp } from "lucide-react";

const SocialMediaIdentity = () => {
  return (
    <SolutionTemplate
      title="Social Media Identity"
      subtitle="Branding · Digital Presence"
      description="Build a cohesive social media presence across all platforms. Profile graphics, templates, and guidelines that make your brand instantly recognizable online."
      heroImage="/assets/unarranged/social-media.jpg"
      benefits={[
        {
          icon: Eye,
          title: "Consistent Presence",
          description: "Unified look across Facebook, Instagram, LinkedIn, Twitter, and more"
        },
        {
          icon: Image,
          title: "Ready-to-Use Templates",
          description: "Create on-brand content quickly with custom Canva templates"
        },
        {
          icon: TrendingUp,
          title: "Professional Image",
          description: "Stand out in crowded feeds with polished, branded content"
        }
      ]}
      features={[
        "Profile pictures and cover photos",
        "Story highlight covers",
        "Post templates (feed, stories, reels)",
        "Ad creative templates",
        "YouTube thumbnails and channel art",
        "LinkedIn banner designs",
        "Canva template library",
        "Social media brand guidelines"
      ]}
      useCases={[
        {
          title: "Content Creators",
          description: "Maintain consistent branding across all content and platforms"
        },
        {
          title: "Growing Businesses",
          description: "Scale social media presence without hiring a designer"
        }
      ]}
      stats={[
        { value: "6+", label: "Platform Kits" },
        { value: "20+", label: "Templates" },
        { value: "Editable", label: "Canva Files" },
        { value: "1 week", label: "Timeline" }
      ]}
    />
  );
};

export default SocialMediaIdentity;
