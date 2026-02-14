import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Code, Zap, Shield, Database } from "lucide-react";

const ApiDevelopment = () => {
  return (
    <SolutionTemplate
      title="API Development"
      subtitle="App Development · Backend Phase"
      description="Build robust, secure APIs that power your mobile applications. RESTful or GraphQL APIs with authentication, data validation, and comprehensive documentation."
      heroImage="/assets/unarranged/working women.jpg"
      benefits={[
        {
          icon: Code,
          title: "Clean API Design",
          description: "Well-structured endpoints that are easy to use and maintain"
        },
        {
          icon: Shield,
          title: "Enterprise Security",
          description: "JWT authentication, rate limiting, and data encryption"
        },
        {
          icon: Zap,
          title: "High Performance",
          description: "Optimized queries and caching for lightning-fast responses"
        }
      ]}
      features={[
        "RESTful or GraphQL API development",
        "JWT authentication and authorization",
        "Database design and optimization",
        "Third-party service integration",
        "File upload and storage handling",
        "Push notification infrastructure",
        "API documentation (Swagger/OpenAPI)",
        "Versioning and backward compatibility"
      ]}
      useCases={[
        {
          title: "Multi-Platform Apps",
          description: "Single API serving iOS, Android, and web applications"
        },
        {
          title: "Microservices Architecture",
          description: "Scalable backend with independent, deployable services"
        }
      ]}
      stats={[
        { value: "< 100ms", label: "Response Time" },
        { value: "99.9%", label: "Uptime" },
        { value: "20+", label: "API Endpoints" },
        { value: "100%", label: "Documented" }
      ]}
    />
  );
};

export default ApiDevelopment;
