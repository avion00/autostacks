import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import CompanyHero from "@/components/company/CompanyHero";
import CompanyStory from "@/components/company/CompanyStory";
import CompanyValues from "@/components/company/CompanyValues";
import CompanyTeam from "@/components/company/CompanyTeam";
import StatsSection from "@/components/StatsSection";

const CompanyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <SEO 
        title="About AutoStacks - AI & Digital Solutions Company"
        description="Learn about AutoStacks, a leading AI and digital transformation company. We deliver innovative AI solutions, web & mobile development, and enterprise software."
        keywords="about AutoStacks, AI company Nepal, digital transformation company, software development company, tech company Biratnagar"
        url="/company"
      />
      <Header />
      <main>
        <CompanyHero />
        <CompanyStory />
        <StatsSection />
        <CompanyValues />
        <CompanyTeam />
      </main>
      <Footer />
    </div>
  );
};

export default CompanyPage;
