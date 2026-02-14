import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import UiUxHero from "@/components/uiUx/UiUxHero";
import UiUxOverview from "@/components/uiUx/UiUxOverview";
import UiUxUseCases from "@/components/uiUx/UiUxUseCases";
import UiUxExpertise from "@/components/uiUx/UiUxExpertise";
import UiUxFAQ from "@/components/uiUx/UiUxFAQ";

import UiUxProcess from "@/components/uiUx/UiUxProcess";
import UiUxPortfolio from "@/components/uiUx/UiUxPortfolio";


/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const UiUxPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <UiUxHero />
        <UiUxProcess />
        <UiUxUseCases />
        {/* <UiUxOverview /> */}
        <UiUxExpertise />
        <UiUxPortfolio/>
        <UiUxFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default UiUxPage;
