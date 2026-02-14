import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AppDevHero from "@/components/appDev/AppDevHero";
import AppDevOverview from "@/components/appDev/AppDevOverview";
import AppDevUseCases from "@/components/appDev/AppDevUseCases";
import AppDevExpertise from "@/components/appDev/AppDevExpertise";
import AppDevFAQ from "@/components/appDev/AppDevFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const AppDevPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <AppDevHero />
        <AppDevOverview />
        <AppDevUseCases />
        <AppDevExpertise />
        <AppDevFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default AppDevPage;
