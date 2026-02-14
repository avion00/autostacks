import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Settings, Edit, Users, Lock } from "lucide-react";

const CmsCreation = () => {
  return (
    <SolutionTemplate
      title="CMS / Admin Panel Creation"
      subtitle="Web Development · Content Management"
      description="Custom content management systems and admin panels tailored to your workflow. Empower your team to manage content, users, and data without technical knowledge."
      heroImage="/assets/unarranged/display.jpg"
      benefits={[
        {
          icon: Edit,
          title: "Easy Content Updates",
          description: "Update website content without developer involvement"
        },
        {
          icon: Users,
          title: "Role-Based Access",
          description: "Control who can view and edit different sections"
        },
        {
          icon: Settings,
          title: "Tailored Workflows",
          description: "Custom admin interfaces designed for your specific needs"
        }
      ]}
      features={[
        "Custom admin dashboard design",
        "CRUD operations for all data models",
        "Rich text editor integration",
        "Media library management",
        "User and permission management",
        "Workflow approval systems",
        "Activity logs and audit trails",
        "Data export and reporting"
      ]}
      useCases={[
        {
          title: "Content-Heavy Websites",
          description: "Blogs, news sites, and publications with frequent updates"
        },
        {
          title: "Multi-Vendor Platforms",
          description: "Marketplaces where vendors manage their own products"
        }
      ]}
      stats={[
        { value: "No Code", label: "Updates" },
        { value: "5min", label: "Training Time" },
        { value: "Custom", label: "Workflows" },
        { value: "Secure", label: "Role-Based" }
      ]}
    />
  );
};

export default CmsCreation;
