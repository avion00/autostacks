import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Eye, Zap, Shield, BarChart } from "lucide-react";

const VisualInspection = () => {
  return (
    <SolutionTemplate
      title="AI Visual Inspection"
      subtitle="Manufacturing · Computer Vision"
      description="Automated quality control using computer vision AI. Detect defects, anomalies, and quality issues in real-time with superhuman accuracy."
      heroImage="/assets/menufacturing.jpg"
      benefits={[
        {
          icon: Eye,
          title: "Microscopic Detection",
          description: "Identify defects invisible to the human eye with sub-millimeter precision"
        },
        {
          icon: Zap,
          title: "Real-Time Processing",
          description: "Inspect products at line speed without slowing down production"
        },
        {
          icon: Shield,
          title: "Consistent Quality",
          description: "Eliminate human error and fatigue for 24/7 reliable inspection"
        }
      ]}
      features={[
        "Deep learning models trained on your products",
        "Multiple defect type detection (cracks, scratches, dents, misalignment)",
        "Color and texture analysis",
        "Dimensional measurement and verification",
        "Integration with production line cameras",
        "Real-time alerts and automated rejection",
        "Detailed defect analytics and reporting",
        "Continuous model improvement and adaptation"
      ]}
      useCases={[
        {
          title: "Automotive Manufacturing",
          description: "Inspect paint quality, weld integrity, and component assembly at every production stage"
        },
        {
          title: "Electronics Production",
          description: "Detect PCB defects, solder quality issues, and component placement errors"
        }
      ]}
      stats={[
        { value: "99.9%", label: "Detection Accuracy" },
        { value: "100%", label: "Products Inspected" },
        { value: "70%", label: "Cost Reduction" },
        { value: "0.1s", label: "Inspection Time" }
      ]}
    />
  );
};

export default VisualInspection;
