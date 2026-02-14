import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { FileCheck, Clock, MessageSquare, TrendingUp } from "lucide-react";

const FnolIntake = () => {
  return (
    <SolutionTemplate
      title="FNOL Intake Automation"
      subtitle="Insurance · AI Automation"
      description="Automate First Notice of Loss (FNOL) intake with conversational AI. Capture claim details 24/7 through voice, chat, or form with intelligent validation."
      heroImage="/assets/insurence.jpg"
      benefits={[
        {
          icon: Clock,
          title: "24/7 Intake",
          description: "Accept claims any time without requiring call center staff"
        },
        {
          icon: MessageSquare,
          title: "Natural Conversation",
          description: "AI guides claimants through the process with empathetic, human-like interaction"
        },
        {
          icon: TrendingUp,
          title: "Faster Processing",
          description: "Reduce FNOL intake time from 15 minutes to 3 minutes"
        }
      ]}
      features={[
        "Multi-channel intake (phone, web, mobile app)",
        "Intelligent question flow based on claim type",
        "Automatic data validation and verification",
        "Photo and document upload",
        "Location and timestamp capture",
        "Police report integration",
        "Claimant authentication",
        "Direct integration with claims management systems"
      ]}
      useCases={[
        {
          title: "Auto Insurance",
          description: "Capture accident details, damage photos, and police reports instantly"
        },
        {
          title: "Property Insurance",
          description: "Document storm damage, theft, or other property losses quickly"
        }
      ]}
      stats={[
        { value: "80%", label: "Faster Intake" },
        { value: "24/7", label: "Availability" },
        { value: "95%", label: "Data Completeness" },
        { value: "60%", label: "Cost Reduction" }
      ]}
    />
  );
};

export default FnolIntake;
