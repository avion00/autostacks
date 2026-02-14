import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import {
  Sparkles,
  Bot,
  FileText,
  Database,
  ShieldCheck,
  Cpu,
  PenTool,
  Layers,
} from "lucide-react";

const GenerativeAiFAQ = () => {
  const faqs = [
    {
      icon: Sparkles,
      question: "What exactly can Generative AI create for my business?",
      answer:
        "GenAI can create product descriptions, marketing copy, ad campaigns, blog posts, design assets, documents, customer replies, insights, and more — all tailored to your data and brand voice.",
    },
    {
      icon: PenTool,
      question: "Can Generative AI match our brand tone and writing style?",
      answer:
        "Yes. We custom-train models on your brand content, ensuring your GenAI output stays consistent, accurate, and aligned with your identity.",
    },
    {
      icon: Bot,
      question: "Can Generative AI automate customer communication?",
      answer:
        "Absolutely. We build conversational GenAI bots that answer questions, draft emails, personalize messages, and support customers across channels.",
    },
    {
      icon: Database,
      question: "Can we use our private data to generate content securely?",
      answer:
        "Yes. Your data stays secure inside your environment. We integrate LLMs safely with encrypted storage and strict permission layers.",
    },
    {
      icon: Cpu,
      question: "Does Generative AI replace employees?",
      answer:
        "No — it boosts productivity by automating repetitive tasks. Employees remain in control while GenAI accelerates their creative and operational work.",
    },
    {
      icon: FileText,
      question: "How does document automation with GenAI work?",
      answer:
        "GenAI takes your templates, customer data, and rules to generate complete documents — proposals, contracts, SOPs, reports — in seconds.",
    },
    {
      icon: ShieldCheck,
      question: "Is Generative AI safe and compliant for enterprise use?",
      answer:
        "Yes. We follow SOC2, GDPR, and best security practices with RBAC, encrypted pipelines, and audit trails.",
    },
    {
      icon: Layers,
      question: "How long does it take to deploy a Generative AI solution?",
      answer:
        "A functional pilot can go live in 2–4 weeks. Full automation pipelines typically take 6–10 weeks based on integrations.",
    },
  ];

  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background"
    >
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <p className="text-sm text-primary uppercase tracking-wide">
            Frequently Asked Questions
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Generative AI Development FAQs
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about deploying Generative AI for
            content, automation, and enterprise productivity.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card/80 border border-border/70 rounded-xl px-6 py-3 shadow-sm hover:border-primary/40"
            >
              <AccordionTrigger className="text-left gap-4 text-base font-semibold flex items-center">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center bg-primary/10 border border-primary/20 rounded-full">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  {question}
                </div>
              </AccordionTrigger>

              <AccordionContent className="pl-12 text-muted-foreground pt-2 pb-4 text-base leading-relaxed">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default GenerativeAiFAQ;
