import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const BrandingFAQ = () => {
  const faqs = [
    {
      question: "How long does a branding project take?",
      answer: "A complete branding project typically takes 4-8 weeks, depending on scope. Logo design alone may take 2-3 weeks, while full brand development with strategy and guidelines takes longer. We'll provide a detailed timeline during our initial consultation."
    },
    {
      question: "What's the difference between a logo and branding?",
      answer: "A logo is just one element of your brand. Branding encompasses your entire identity — including logo, colors, fonts, messaging, tone of voice, and how you present yourself across all touchpoints. It's the complete experience people have with your business."
    },
    {
      question: "Do you provide brand guidelines?",
      answer: "Yes! Every branding project includes comprehensive brand guidelines (brand book) that document proper usage of your logo, colors, fonts, imagery, and messaging. This ensures consistency across all marketing materials."
    },
    {
      question: "Can you help rebrand an existing business?",
      answer: "Absolutely. We specialize in both new brand creation and rebranding existing businesses. We'll assess your current brand, identify what's working, and develop a strategy to evolve your identity while maintaining brand equity."
    },
    {
      question: "What file formats will I receive?",
      answer: "You'll receive your logo and brand assets in all necessary formats including vector files (AI, EPS, SVG), high-resolution PNG/JPG, and web-optimized versions. We also provide files optimized for print and digital use."
    },
    {
      question: "Do you help with brand implementation?",
      answer: "Yes! Beyond design, we can help implement your brand across websites, social media, marketing materials, packaging, and more. We offer ongoing support to ensure your brand is consistently applied."
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Branding Questions Answered
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our branding services
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border rounded-lg px-6 bg-card"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="font-semibold text-lg">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default BrandingFAQ;
