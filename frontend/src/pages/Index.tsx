
import React from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import Features from "@/components/Features";
import Services from "@/components/Services";
import SuccessStories from "@/components/SuccessStories";
import AboutSection from '@/components/AboutSection';
import CompanyStats from "@/components/StatsSection";
import Testimonials from '@/components/Testimonials';
import ExecutionProcess from "@/components/ExecutionProcess";
import BlogShowcase from "@/components/BlogShowcase";
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="AutoStacks - AI Chatbot Development, Web & Mobile App Development, UI/UX Design Services"
        description="AutoStacks offers AI chatbot development, WhatsApp bots, web development (React, Next.js, Django), mobile app development (iOS/Android), WordPress development, UI/UX design, Shopify/WooCommerce, SEO services, and digital transformation solutions. Leading tech company in Nepal."
        keywords="AI chatbot development, WhatsApp chatbots, webchat chatbots, Instagram chatbots, Facebook chatbots, email automation bots, AI knowledgebase systems, OpenAI integration, DeepSeek API, mobile app development, iOS app development, Android app development, web development, React development, Next.js development, Django development, WordPress website development, WordPress plugin development, custom CRM development, ERP development, admin dashboard development, automation systems, workflow systems, UI/UX design, graphic design, brand identity design, website redesign, Shopify store development, WooCommerce development, SEO services, social media management, business consulting, digital strategy, Nepal tech company, Biratnagar IT company"
        url="/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "AutoStacks",
          "url": "https://autostacks.com",
          "logo": "https://autostacks.com/logo.png",
          "description": "Leading provider of AI chatbot development, web & mobile app development, UI/UX design, and digital transformation services",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Biratnagar",
            "addressCountry": "Nepal"
          },
          "sameAs": [
            "https://www.facebook.com/autostacks",
            "https://www.linkedin.com/company/autostacks",
            "https://twitter.com/autostacks",
            "https://www.instagram.com/autostacks"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "AutoStacks Services",
            "itemListElement": [
              {
                "@type": "Service",
                "name": "AI Chatbot Development",
                "description": "Custom AI chatbot development for WhatsApp, webchat, Instagram, Facebook, and email automation"
              },
              {
                "@type": "Service",
                "name": "Mobile App Development",
                "description": "Native iOS and Android app development with React Native and Flutter"
              },
              {
                "@type": "Service",
                "name": "Web Development",
                "description": "Full-stack web development using React, Next.js, Django, WordPress"
              },
              {
                "@type": "Service",
                "name": "UI/UX Design",
                "description": "Professional UI/UX design, graphic design, and brand identity services"
              },
              {
                "@type": "Service",
                "name": "E-commerce Development",
                "description": "Shopify store and WooCommerce development services"
              },
              {
                "@type": "Service",
                "name": "SEO Services",
                "description": "Search engine optimization and digital marketing services"
              }
            ]
          },
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://autostacks.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }}
      />
      <Header />
      <main>
        <HeroSection />
        <Services />
        <SuccessStories />
        <AboutSection />
        <CompanyStats />
        <Testimonials />
        <ExecutionProcess />
        <BlogShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
