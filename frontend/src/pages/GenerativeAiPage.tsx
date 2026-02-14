import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import GenerativeAiHero from "@/components/generative-ai/GenerativeAiHero";
import GenerativeAiOverview from "@/components/generative-ai/GenerativeAiOverview";
import GenerativeAiUseCases from "@/components/generative-ai/GenerativeAiUseCases";
import GenerativeAiExpertise from "@/components/generative-ai/GenerativeAiExpertise";
import GenerativeAiFAQ from "@/components/generative-ai/GenerativeAiFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const GenerativeAiPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <GenerativeAiHero />
        <GenerativeAiOverview />
        <GenerativeAiUseCases />
        <GenerativeAiExpertise />
        <GenerativeAiFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default GenerativeAiPage;