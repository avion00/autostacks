import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MachineLearningHero from "@/components/MachineLearning/MachineLearningHero";
import MachineLearningOverview from "@/components/MachineLearning/MachineLearningOverview";
import MachineLearningUseCases from "@/components/MachineLearning/MachineLearningUseCases";
import MachineLearningExpertise from "@/components/MachineLearning/MachineLearningExpertise";
import MachineLearningFAQ from "@/components/MachineLearning/MachineLearningFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const MachineLearningPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <MachineLearningHero />
        <MachineLearningOverview />
        <MachineLearningUseCases />
        <MachineLearningExpertise />
        <MachineLearningFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default MachineLearningPage;
