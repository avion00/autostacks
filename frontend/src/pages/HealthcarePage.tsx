import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HealthcareHero from "@/components/healthcare/HealthcareHero";
import HealthcareOverview from "@/components/healthcare/HealthcareOverview";
import HealthcareUseCases from "@/components/healthcare/HealthcareUseCases";
import HealthcareExpertise from "@/components/healthcare/HealthcareExpertise";
import HealthcareFAQ from "@/components/healthcare/HealthcareFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const HealthcarePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <HealthcareHero />
        <HealthcareOverview />
        <HealthcareUseCases />
        <HealthcareExpertise />
        <HealthcareFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default HealthcarePage;
