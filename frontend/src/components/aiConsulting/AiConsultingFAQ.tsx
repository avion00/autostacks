import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const AiConsultingFAQ = () => {
  const faqs = [
    {
      question: "How long does an AI consulting engagement typically last?",
      answer: "The duration varies based on scope. A strategic assessment might take 4-6 weeks, while a comprehensive strategy with roadmap development typically takes 8-12 weeks. Ongoing advisory engagements can extend for months as we support your implementation."
    },
    {
      question: "Do we need technical expertise to work with you?",
      answer: "No. We work with organizations at all levels of AI maturity. We translate technical concepts into business language and can help you build internal capabilities from scratch or augment existing teams."
    },
    {
      question: "What industries do you specialize in?",
      answer: "We have deep expertise across manufacturing, healthcare, insurance, real estate, financial services, and retail. Our consultants understand industry-specific challenges and regulatory requirements."
    },
    {
      question: "Can you help us identify which AI use cases to prioritize?",
      answer: "Absolutely. We use a structured framework to evaluate potential use cases based on business impact, technical feasibility, data availability, and strategic alignment. We help you build a prioritized roadmap with quick wins and long-term initiatives."
    },
    {
      question: "Do you provide implementation support or just strategy?",
      answer: "We offer both. While some clients only need strategic guidance, we can also support implementation through our development teams or partner with your existing vendors to ensure successful execution."
    },
    {
      question: "How do you measure the success of AI initiatives?",
      answer: "We define clear KPIs upfront aligned with your business objectives—whether that's cost reduction, revenue growth, efficiency gains, or customer satisfaction improvements. We establish baseline metrics and tracking mechanisms to measure ROI."
    }
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Consulting FAQs
          </h2>
          <p className="text-lg text-muted-foreground">
            Common questions about our AI consulting services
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

export default AiConsultingFAQ;
