import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Navigation, Heart, TrendingUp, Users } from "lucide-react";

const CareNavigation = () => {
  return (
    <SolutionTemplate
      title="AI Care Navigation"
      subtitle="Healthcare · Patient Engagement"
      description="Guide patients through their healthcare journey with AI. Personalized care recommendations, appointment coordination, and proactive health management."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Navigation,
          title: "Guided Care Paths",
          description: "AI creates personalized care plans based on patient conditions and history"
        },
        {
          icon: Heart,
          title: "Better Outcomes",
          description: "Improve adherence and reduce readmissions through proactive engagement"
        },
        {
          icon: TrendingUp,
          title: "Reduce Costs",
          description: "Prevent unnecessary ER visits and complications with early intervention"
        }
      ]}
      features={[
        "Personalized care pathway recommendations",
        "Appointment and test coordination",
        "Medication reminder and management",
        "Symptom monitoring and alerts",
        "Provider matching and referrals",
        "Insurance and benefit navigation",
        "Educational content delivery",
        "Integration with EHR and health apps"
      ]}
      useCases={[
        {
          title: "Chronic Disease Management",
          description: "Support diabetes, heart disease, and other chronic condition patients"
        },
        {
          title: "Post-Discharge Care",
          description: "Reduce readmissions with structured follow-up and monitoring"
        }
      ]}
      stats={[
        { value: "25%", label: "Readmission Reduction" },
        { value: "85%", label: "Adherence Rate" },
        { value: "4.8/5", label: "Patient Satisfaction" },
        { value: "30%", label: "Cost Savings" }
      ]}
    />
  );
};

export default CareNavigation;
