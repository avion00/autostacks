import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Rocket, Shield, RefreshCw, CheckCircle } from "lucide-react";

const DeploymentMaintenance = () => {
  return (
    <SolutionTemplate
      title="Deployment & Maintenance"
      subtitle="Web Development · Launch & Support"
      description="Seamless deployment to production and ongoing maintenance. CI/CD pipelines, monitoring, updates, and support to keep your website running flawlessly."
      heroImage="/assets/unarranged/tech-company.jpg"
      benefits={[
        {
          icon: Rocket,
          title: "Zero-Downtime Deploys",
          description: "Ship updates without interrupting users or services"
        },
        {
          icon: Shield,
          title: "Proactive Monitoring",
          description: "Catch and fix issues before they impact users"
        },
        {
          icon: RefreshCw,
          title: "Regular Updates",
          description: "Security patches, dependency updates, and feature enhancements"
        }
      ]}
      features={[
        "Cloud hosting setup (AWS, Vercel, Netlify)",
        "CI/CD pipeline configuration",
        "SSL certificate and domain setup",
        "Automated backups",
        "Uptime monitoring and alerting",
        "Performance tracking",
        "Security updates and patches",
        "24/7 support and maintenance"
      ]}
      useCases={[
        {
          title: "Business-Critical Sites",
          description: "Ensure maximum uptime for sites that drive revenue"
        },
        {
          title: "Growing Startups",
          description: "Scale infrastructure as your traffic and features grow"
        }
      ]}
      stats={[
        { value: "99.99%", label: "Uptime SLA" },
        { value: "< 5min", label: "Incident Response" },
        { value: "Auto", label: "Backups" },
        { value: "24/7", label: "Support" }
      ]}
    />
  );
};

export default DeploymentMaintenance;
