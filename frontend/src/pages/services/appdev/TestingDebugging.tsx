import React from "react";
import SolutionTemplate from "@/pages/SolutionTemplate";
import { Bug, CheckCircle, Zap, Shield } from "lucide-react";

const TestingDebugging = () => {
  return (
    <SolutionTemplate
      title="Testing & Debugging"
      subtitle="App Development · Quality Assurance"
      description="Comprehensive testing and debugging to ensure your app is rock-solid. Unit tests, integration tests, and rigorous QA across devices before launch."
      heroImage="/assets/unarranged/mobile-app-map.jpg"
      benefits={[
        {
          icon: CheckCircle,
          title: "Bug-Free Launch",
          description: "Catch and fix issues before users experience them"
        },
        {
          icon: Shield,
          title: "Reliability",
          description: "Automated tests ensure features work as expected"
        },
        {
          icon: Zap,
          title: "Faster Updates",
          description: "Confidently ship new features with test coverage"
        }
      ]}
      features={[
        "Unit testing for business logic",
        "Integration testing for API interactions",
        "UI/Widget testing for user interface",
        "Manual testing on real devices",
        "Performance and memory profiling",
        "Crash analytics integration",
        "Beta testing coordination",
        "Bug tracking and resolution"
      ]}
      useCases={[
        {
          title: "Pre-Launch QA",
          description: "Thorough testing before app store submission"
        },
        {
          title: "Continuous Testing",
          description: "Automated test suites that run with every code change"
        }
      ]}
      stats={[
        { value: "80%+", label: "Code Coverage" },
        { value: "10+", label: "Test Devices" },
        { value: "100+", label: "Test Cases" },
        { value: "1 week", label: "QA Timeline" }
      ]}
    />
  );
};

export default TestingDebugging;
