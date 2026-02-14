import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AgenticAiHero from "@/components/agentic-ai/AgenticAiHero";
import AgenticAiOverview from "@/components/agentic-ai/AgenticAiOverview";
import AgenticAiUseCases from "@/components/agentic-ai/AgenticAiUseCases";
import AgenticAiExpertise from "@/components/agentic-ai/AgenticAiExpertise";
import AgenticAiFAQ from "@/components/agentic-ai/AgenticAiFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const AgenticAiPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <AgenticAiHero />
        <AgenticAiOverview />
        <AgenticAiUseCases />
        <AgenticAiExpertise />
        <AgenticAiFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default AgenticAiPage;
