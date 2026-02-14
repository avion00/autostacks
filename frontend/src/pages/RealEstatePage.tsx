import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RealEstateHero from "@/components/realestate/RealEstateHero";
import RealEstateOverview from "@/components/realestate/RealEstateOverview";
import RealEstateUseCases from "@/components/realestate/RealEstateUseCases";
import RealEstateExpertise from "@/components/realestate/RealEstateExpertise";
import RealEstateFAQ from "@/components/realestate/RealEstateFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const RealEstatePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <RealEstateHero />
        <RealEstateOverview />
        <RealEstateUseCases />
        <RealEstateExpertise />
        <RealEstateFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default RealEstatePage;
