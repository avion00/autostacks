import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AiConsultingHero from "@/components/aiConsulting/AiConsultingHero";
import AiConsultingOverview from "@/components/aiConsulting/AiConsultingOverview";
import AiConsultingServices from "@/components/aiConsulting/AiConsultingServices";
import AiConsultingProcess from "@/components/aiConsulting/AiConsultingProcess";
import AiConsultingFAQ from "@/components/aiConsulting/AiConsultingFAQ";

const AiConsultingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <AiConsultingHero />
        <AiConsultingOverview />
        <AiConsultingServices />
        <AiConsultingProcess />
        <AiConsultingFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default AiConsultingPage;
