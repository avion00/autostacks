import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Calendar, Clock, Users, Zap } from "lucide-react";

const SchedulingAgent = () => {
  return (
    <SolutionTemplate
      title="AI Scheduling Agent"
      subtitle="Real Estate · Automation"
      description="Automate showing appointments, open houses, and consultations with AI. Handle scheduling 24/7 with calendar integration and confirmations."
      heroImage="/assets/realestate.jpg"
      benefits={[
        {
          icon: Clock,
          title: "24/7 Scheduling",
          description: "Clients can book showings anytime without waiting for office hours"
        },
        {
          icon: Zap,
          title: "Instant Confirmation",
          description: "AI checks availability and confirms appointments in real-time"
        },
        {
          icon: Users,
          title: "Better Experience",
          description: "Seamless booking process increases showing attendance by 40%"
        }
      ]}
      features={[
        "Calendar integration (Google, Outlook, etc.)",
        "Availability management across multiple agents",
        "Showing preference capture",
        "Automatic reminders and confirmations",
        "Rescheduling and cancellation handling",
        "Lockbox code and access instructions",
        "Travel time buffer calculation",
        "Integration with showing services"
      ]}
      useCases={[
        {
          title: "Residential Agents",
          description: "Let buyers schedule showings directly without phone tag"
        },
        {
          title: "Property Management",
          description: "Automate lease viewing appointments for rental properties"
        }
      ]}
      stats={[
        { value: "24/7", label: "Booking Availability" },
        { value: "85%", label: "Booking Rate" },
        { value: "40%", label: "More Showings" },
        { value: "70%", label: "Time Saved" }
      ]}
    />
  );
};

export default SchedulingAgent;
