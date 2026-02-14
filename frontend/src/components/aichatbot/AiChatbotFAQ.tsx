import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Bot,
  ShieldCheck,
  Cpu,
  Network,
  MessageSquare,
  Languages,
  Clock,
  Wrench,
  BarChart3,
  FileText,
  Smartphone,
  Globe2,
  Brain,
} from "lucide-react";

const FAQS = [
  {
    icon: Bot,
    question:
      "How is an AI chatbot different from a traditional scripted chatbot?",
    answer:
      "AI chatbots understand context, intent, and natural language — not predefined flows. They adapt to each user, ask smart follow-up questions, personalize responses, and can integrate with live business systems. Scripted bots simply follow fixed rule paths.",
  },
  {
    icon: MessageSquare,
    question: "Can the chatbot handle multiple languages?",
    answer:
      "Yes. Our chatbots support 40+ languages with native-level fluency. They understand slang, mixed languages, and regional variations — making them ideal for global businesses.",
  },
  {
    icon: ShieldCheck,
    question: "How secure is Autostacks' AI chatbot system?",
    answer:
      "We follow enterprise-grade security with encryption, token-based authentication, data minimization, audit logs, and GDPR/HIPAA-ready data handling. Sensitive information can be anonymized before processing.",
  },
  {
    icon: Network,
    question: "Can the chatbot integrate with CRM, ERP, or custom APIs?",
    answer:
      "Absolutely. We integrate with tools like HubSpot, Salesforce, Zoho, Monday, Calendars, Helpdesks, and any REST/GraphQL API. The bot can create contacts, update deals, fetch data, or trigger workflows.",
  },
  {
    icon: Brain,
    question: "How accurate are the chatbot’s responses?",
    answer:
      "Our bots use Retrieval-Augmented Generation (RAG) and custom domain fine-tuning to ensure factual, consistent responses. They learn from your documents, website, FAQs, and SOPs with continuous improvement.",
  },
  {
    icon: Globe2,
    question: "Which channels does the chatbot support?",
    answer:
      "Web Chat, WhatsApp, Instagram, Messenger, Telegram, SMS, Email, and even Voice Calls with AI speech models. All channels sync user history for a unified experience.",
  },
  {
    icon: Smartphone,
    question: "Can the chatbot handle voice calls?",
    answer:
      "Yes. We offer AI voice agents that can answer calls, collect details, verify identity, provide information, and route calls — all with natural, human-like speech.",
  },
  {
    icon: Clock,
    question: "How long does it take to deploy a chatbot?",
    answer:
      "Most deployments take 7–14 days depending on complexity. Simple FAQ bots can go live in 48 hours. Fully integrated sales/support agents with automations may take 3–4 weeks.",
  },
  {
    icon: Wrench,
    question: "Can the chatbot be fully customized for our business?",
    answer:
      "Yes. Conversational tone, workflows, integrations, triggers, automations, fallback actions, and data sources are all customized to your exact requirements.",
  },
  {
    icon: FileText,
    question:
      "Will the chatbot understand our products, policies, and documents?",
    answer:
      "The bot is trained on your website, PDFs, spreadsheets, product catalogs, help docs, legal policies, and API data. It builds a reliable internal knowledge base for precise answers.",
  },
  {
    icon: BarChart3,
    question: "What kind of analytics do we get?",
    answer:
      "You get real-time analytics on user interactions, lead quality, conversation drop-offs, satisfaction scores, popular questions, conversion rates, CSAT, and revenue attribution.",
  },
  {
    icon: Cpu,
    question: "Can we scale the chatbot to handle thousands of conversations?",
    answer:
      "Yes. Our architecture is built for high concurrency. Whether you have 50 or 50,000 conversations per day, the system automatically scales with load.",
  },
];

const AiChatbotFAQ = () => {
  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-14">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            AI Chatbot Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about deploying intelligent chat
            automation across your business and customer communication stack.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {FAQS.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl px-6 py-2 shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              <AccordionTrigger className="flex items-center justify-between gap-4 text-left py-3 text-base font-semibold text-foreground hover:no-underline">
                {/* Icon + Question */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span>{question}</span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground pt-2 pb-4 pl-12 text-base leading-relaxed">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default AiChatbotFAQ;
