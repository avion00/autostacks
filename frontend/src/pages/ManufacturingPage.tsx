import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ManufacturingHero from "@/components/manufacture/ManufacturingHero";
import ManufacturingOverview from "@/components/manufacture/ManufacturingOverview";
import ManufacturingUseCases from "@/components/manufacture/ManufacturingUseCases";
import ManufacturingExpertise from "@/components/manufacture/ManufacturingExpertise";
import ManufacturingFAQ from "@/components/manufacture/ManufacturingFAQ";




/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const ManufacturingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <ManufacturingHero />
        <ManufacturingOverview />
        <ManufacturingUseCases />
        <ManufacturingExpertise />
        <ManufacturingFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default ManufacturingPage;
