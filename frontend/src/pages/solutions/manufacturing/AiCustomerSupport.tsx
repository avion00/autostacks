import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { MessageSquare, Clock, Users, TrendingUp } from "lucide-react";

const AiCustomerSupport = () => {
  return (
    <SolutionTemplate
      title="AI Customer Support"
      subtitle="Manufacturing · Conversational AI"
      description="24/7 intelligent customer support for technical queries. AI agents handle product inquiries, troubleshooting, and order status with human-like conversation."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Clock,
          title: "24/7 Availability",
          description: "Provide instant support around the clock without increasing headcount"
        },
        {
          icon: Users,
          title: "Handle More Volume",
          description: "Scale support operations to handle 10x more inquiries simultaneously"
        },
        {
          icon: TrendingUp,
          title: "Improve Satisfaction",
          description: "Reduce response times from hours to seconds, increasing customer satisfaction"
        }
      ]}
      features={[
        "Product specification and documentation lookup",
        "Technical troubleshooting guidance",
        "Order status and tracking",
        "Lead time and availability queries",
        "Quote request handling",
        "Multi-channel support (web, email, SMS)",
        "Seamless escalation to human agents",
        "Integration with CRM and ERP systems"
      ]}
      useCases={[
        {
          title: "Industrial Equipment Suppliers",
          description: "Answer technical questions about machinery, parts compatibility, and maintenance"
        },
        {
          title: "B2B Manufacturing",
          description: "Handle order inquiries, lead time questions, and custom quote requests"
        }
      ]}
      stats={[
        { value: "80%", label: "Queries Automated" },
        { value: "< 30s", label: "Response Time" },
        { value: "4.8/5", label: "Customer Rating" },
        { value: "60%", label: "Cost Reduction" }
      ]}
    />
  );
};

export default AiCustomerSupport;
