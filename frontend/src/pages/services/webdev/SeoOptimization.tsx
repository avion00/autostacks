import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Search, TrendingUp, Zap, Target } from "lucide-react";

const SeoOptimization = () => {
  return (
    <SolutionTemplate
      title="SEO & Performance Optimization"
      subtitle="Web Development · Optimization Phase"
      description="Optimize your website for search engines and speed. Technical SEO, performance tuning, and best practices to rank higher and convert better."
      heroImage="/assets/unarranged/laptopdark.jpg"
      benefits={[
        {
          icon: Search,
          title: "Higher Rankings",
          description: "Technical SEO that helps you rank on Google's first page"
        },
        {
          icon: Zap,
          title: "Lightning Speed",
          description: "Optimized performance for faster loads and better UX"
        },
        {
          icon: TrendingUp,
          title: "More Traffic",
          description: "Increased organic visibility drives qualified leads"
        }
      ]}
      features={[
        "On-page SEO optimization",
        "Meta tags and schema markup",
        "XML sitemap and robots.txt",
        "Image optimization and lazy loading",
        "Code splitting and minification",
        "CDN configuration",
        "Core Web Vitals optimization",
        "Mobile-first indexing compliance"
      ]}
      useCases={[
        {
          title: "Local Businesses",
          description: "Local SEO to appear in 'near me' searches and Google Maps"
        },
        {
          title: "E-Commerce",
          description: "Product page optimization for shopping search results"
        }
      ]}
      stats={[
        { value: "95+", label: "Lighthouse Score" },
        { value: "< 2s", label: "Load Time" },
        { value: "100%", label: "SEO Optimized" },
        { value: "2x", label: "Organic Traffic" }
      ]}
    />
  );
};

export default SeoOptimization;
