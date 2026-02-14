import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Shield, BarChart, TrendingUp, AlertTriangle } from "lucide-react";

const QualityControl = () => {
  return (
    <SolutionTemplate
      title="AI Quality Control"
      subtitle="Manufacturing · Predictive Analytics"
      description="Predictive quality analytics to prevent defects before they occur. Monitor production in real-time and optimize processes for zero-defect manufacturing."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Shield,
          title: "Defect Prevention",
          description: "Identify quality issues before they result in defective products"
        },
        {
          icon: TrendingUp,
          title: "Optimize Processes",
          description: "Use AI insights to continuously improve manufacturing processes"
        },
        {
          icon: AlertTriangle,
          title: "Early Warnings",
          description: "Real-time alerts when process parameters drift from optimal ranges"
        }
      ]}
      features={[
        "Real-time SPC (Statistical Process Control)",
        "Predictive defect modeling",
        "Root cause analysis automation",
        "Process parameter optimization",
        "Quality trend analytics",
        "Integration with sensors and PLCs",
        "Automated reporting and dashboards",
        "Corrective action tracking"
      ]}
      useCases={[
        {
          title: "Automotive Assembly",
          description: "Monitor welding, painting, and assembly processes to maintain six sigma quality"
        },
        {
          title: "Food & Beverage",
          description: "Ensure product consistency and compliance with safety standards"
        }
      ]}
      stats={[
        { value: "60%", label: "Defect Reduction" },
        { value: "45%", label: "Scrap Savings" },
        { value: "99.5%", label: "Quality Rate" },
        { value: "Real-time", label: "Monitoring" }
      ]}
    />
  );
};

export default QualityControl;
