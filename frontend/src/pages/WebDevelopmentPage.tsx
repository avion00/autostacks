import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WebDevHero from "@/components/webDev/WebDevHero";
import WebDevOverview from "@/components/webDev/WebDevOverview";
import WebDevUseCases from "@/components/webDev/WebDevUseCases";
import WebDevExpertise from "@/components/webDev/WebDevExpertise";
import WebDevFAQ from "@/components/webDev/WebDevFAQ";

const WebDevelopmentPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <WebDevHero />
        <WebDevOverview />
        <WebDevUseCases />
        <WebDevExpertise />
        <WebDevFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default WebDevelopmentPage;
