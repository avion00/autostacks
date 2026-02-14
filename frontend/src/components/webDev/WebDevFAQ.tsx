import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WebDevFAQ = () => {
  const faqs = [
    {
      question: "What's your typical web development timeline?",
      answer: "Project timelines vary based on complexity. A simple website takes 2-4 weeks, while complex web applications may take 2-6 months. We provide detailed timelines during our initial consultation."
    },
    {
      question: "Do you provide ongoing maintenance and support?",
      answer: "Yes! We offer comprehensive maintenance packages including security updates, bug fixes, performance optimization, and feature enhancements. We're committed to your long-term success."
    },
    {
      question: "Will my website be mobile-friendly?",
      answer: "Absolutely. All our websites are built with a mobile-first approach, ensuring perfect functionality and appearance across all devices, from smartphones to large desktop screens."
    },
    {
      question: "Can you help with hosting and domain setup?",
      answer: "Yes, we provide end-to-end services including domain registration, hosting setup, SSL certificates, and deployment. We can also work with your existing hosting provider if you prefer."
    },
    {
      question: "What's included in your web development service?",
      answer: "Our service includes discovery & planning, UI/UX design, frontend & backend development, testing, deployment, training, and post-launch support. We handle everything from concept to launch."
    },
    {
      question: "Do you redesign existing websites?",
      answer: "Yes! We specialize in website redesigns and modernization. We can refresh your site's look, improve performance, enhance SEO, and add new features while preserving your valuable content."
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers.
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

export default WebDevFAQ;
