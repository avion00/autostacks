import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { MessageSquare, Clock, Users, Heart } from "lucide-react";

const PatientFaq = () => {
  return (
    <SolutionTemplate
      title="Patient FAQ Agent"
      subtitle="Healthcare · Conversational AI"
      description="AI-powered virtual assistant for patient inquiries. Answer common questions about appointments, medications, billing, and health information 24/7."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Clock,
          title: "24/7 Availability",
          description: "Provide instant answers to patient questions at any time"
        },
        {
          icon: Users,
          title: "Reduce Call Volume",
          description: "Handle 70% of routine inquiries without human intervention"
        },
        {
          icon: Heart,
          title: "Improve Satisfaction",
          description: "Instant responses and convenient self-service boost patient experience"
        }
      ]}
      features={[
        "Appointment scheduling and rescheduling",
        "Prescription refill requests",
        "Billing and insurance questions",
        "Test results explanation",
        "Facility directions and information",
        "Post-visit care instructions",
        "HIPAA-compliant conversations",
        "Seamless escalation to staff when needed"
      ]}
      useCases={[
        {
          title: "Multi-location Practices",
          description: "Provide consistent patient support across all locations"
        },
        {
          title: "Large Health Systems",
          description: "Scale patient engagement without increasing call center staff"
        }
      ]}
      stats={[
        { value: "70%", label: "Inquiries Handled" },
        { value: "< 15s", label: "Response Time" },
        { value: "4.7/5", label: "Satisfaction Score" },
        { value: "50%", label: "Cost Reduction" }
      ]}
    />
  );
};

export default PatientFaq;
