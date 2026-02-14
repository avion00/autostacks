import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AiChatbotHero from "@/components/aichatbot/AiChatbotHero";
import AiChatbotOverview from "@/components/aichatbot/AiChatbotOverview";
import AiChatbotUseCases from "@/components/aichatbot/AiChatbotUseCases";
import AiChatbotExpertise from "@/components/aichatbot/AiChatbotExpertise";
import AiChatbotFAQ from "@/components/aichatbot/AiChatbotFAQ";

/* ─────────────────────────────────────────────
   🌐  Final Page Export
───────────────────────────────────────────── */
const AiChatbotPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <AiChatbotHero />
        <AiChatbotOverview />
        <AiChatbotUseCases />
        <AiChatbotExpertise />
        <AiChatbotFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default AiChatbotPage;
