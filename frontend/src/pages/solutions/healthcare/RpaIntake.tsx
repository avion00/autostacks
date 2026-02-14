import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Clipboard, Zap, Target, TrendingDown } from "lucide-react";

const RpaIntake = () => {
  return (
    <SolutionTemplate
      title="RPA for Patient Intake"
      subtitle="Healthcare · Process Automation"
      description="Automate patient registration and intake with RPA. Extract information from forms, verify insurance, and update systems automatically."
      heroImage="/assets/healthcare.jpg"
      benefits={[
        {
          icon: Zap,
          title: "80% Faster Intake",
          description: "Process patient registration in minutes instead of 15-20 minutes"
        },
        {
          icon: Target,
          title: "Eliminate Errors",
          description: "Reduce data entry mistakes that lead to claim denials"
        },
        {
          icon: TrendingDown,
          title: "Lower Costs",
          description: "Reduce administrative burden and allow staff to focus on patient care"
        }
      ]}
      features={[
        "Automatic form data extraction (paper and digital)",
        "Insurance verification and eligibility checks",
        "EHR and practice management system updates",
        "ID and insurance card scanning",
        "Demographics validation",
        "Consent form management",
        "Co-pay calculation",
        "Appointment confirmation"
      ]}
      useCases={[
        {
          title: "Outpatient Clinics",
          description: "Streamline check-in process and reduce patient wait times"
        },
        {
          title: "Emergency Departments",
          description: "Capture complete patient information quickly during critical situations"
        }
      ]}
      stats={[
        { value: "80%", label: "Faster Processing" },
        { value: "95%", label: "Data Accuracy" },
        { value: "50%", label: "Staff Time Saved" },
        { value: "4.5/5", label: "Patient Satisfaction" }
      ]}
    />
  );
};

export default RpaIntake;
