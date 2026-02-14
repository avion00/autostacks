import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BrandingHero from "@/components/branding/BrandingHero";
import BrandingOverview from "@/components/branding/BrandingOverview";
import BrandingServices from "@/components/branding/BrandingServices";
import BrandingProcess from "@/components/branding/BrandingProcess";
import BrandingFAQ from "@/components/branding/BrandingFAQ";

const BrandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        <BrandingHero />
        <BrandingOverview />
        <BrandingServices />
        <BrandingProcess />
        <BrandingFAQ />
      </main>
      <Footer />
    </div>
  );
};

export default BrandingPage;
