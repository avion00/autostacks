import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Database, Server, Shield, Zap } from "lucide-react";

const BackendSetup = () => {
  return (
    <SolutionTemplate
      title="Backend & Database Setup"
      subtitle="Web Development · Backend Phase"
      description="Build scalable server infrastructure and database architecture. Secure, performant backends that handle your data and business logic with enterprise-grade reliability."
      heroImage="/assets/unarranged/code.jpg"
      benefits={[
        {
          icon: Database,
          title: "Optimized Data Layer",
          description: "Efficient database design for fast queries and data integrity"
        },
        {
          icon: Shield,
          title: "Enterprise Security",
          description: "Authentication, authorization, and data protection built-in"
        },
        {
          icon: Zap,
          title: "Scalable Architecture",
          description: "Backend that grows with your traffic and data needs"
        }
      ]}
      features={[
        "Node.js, Python, or PHP backend development",
        "PostgreSQL, MySQL, or MongoDB setup",
        "RESTful API development",
        "Authentication and user management",
        "File upload and storage (AWS S3, Cloudinary)",
        "Email and notification services",
        "Background job processing",
        "API rate limiting and security"
      ]}
      useCases={[
        {
          title: "E-Commerce Platforms",
          description: "Handle products, orders, payments, and customer data securely"
        },
        {
          title: "SaaS Applications",
          description: "Multi-tenant architecture with subscription management"
        }
      ]}
      stats={[
        { value: "99.9%", label: "Uptime" },
        { value: "< 50ms", label: "API Response" },
        { value: "10K+", label: "Concurrent Users" },
        { value: "Encrypted", label: "Data Storage" }
      ]}
    />
  );
};

export default BackendSetup;
