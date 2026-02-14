import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InsuranceHero from "@/components/insurance/InsuranceHero";
import InsuranceOverview from "@/components/insurance/InsuranceOverview";
import InsuranceUseCases from "@/components/insurance/InsuranceUseCases";
import InsuranceExpertise from "@/components/insurance/InsuranceExpertise";
import InsuranceFAQ from "@/components/insurance/InsuranceFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const InsurancePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <InsuranceHero />
        <InsuranceOverview />
        <InsuranceUseCases />
        <InsuranceExpertise />
        <InsuranceFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default InsurancePage;
