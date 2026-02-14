import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  Bot,
  Building,
  Workflow,
  Settings,
  Layers,
  Database,
  ShieldCheck,
} from "lucide-react";

const RealEstateFAQ = () => {
  const faqs = [
    {
      icon: Cpu,
      question: "How can AI transform the real estate industry?",
      answer:
        "AI automates repetitive real estate tasks like lead qualification, property recommendations, and document verification. It also enhances decision-making with predictive pricing, investment analytics, and automated customer engagement — boosting efficiency and sales performance.",
    },
    {
      icon: Layers,
      question: "Can AI help in property valuation and pricing accuracy?",
      answer:
        "Yes. AI uses historical data, location trends, and market insights to estimate real-time property values and price recommendations. This helps developers, agents, and investors make smarter, faster, and more accurate pricing decisions.",
    },
    {
      icon: Workflow,
      question: "How do we start integrating AI into our real estate business?",
      answer:
        "We begin with a short discovery session to understand your operations, CRM setup, and goals. Then we identify key areas — such as lead automation, pricing, or analytics — for pilot AI integration. Once results are validated, we scale the solution across your platform.",
    },
    {
      icon: Database,
      question: "Can AI integrate with our existing CRM or property systems?",
      answer:
        "Absolutely. We develop custom API connectors that integrate AI engines with your CRM, property listing software, or marketing tools — ensuring smooth data flow and unified automation without replacing your current systems.",
    },
    {
      icon: Bot,
      question: "What kind of chatbots are most effective for real estate?",
      answer:
        "AI chatbots that can answer property-related questions, schedule viewings, pre-qualify leads, and provide recommendations are highly effective. They engage visitors 24/7 across chat, WhatsApp, or web — capturing leads even after business hours.",
    },
    {
      icon: Building,
      question: "Can AI improve property marketing and buyer engagement?",
      answer:
        "Definitely. AI analyzes buyer behavior to personalize listings, highlight relevant properties, and optimize marketing campaigns. This leads to higher engagement, lower bounce rates, and increased booking conversions.",
    },
    {
      icon: ShieldCheck,
      question: "Is AI safe for handling client and property data?",
      answer:
        "Yes. All AI tools are deployed within secure environments following GDPR and ISO standards. We ensure encrypted storage, restricted access, and compliance with industry regulations to protect sensitive client and financial data.",
    },
    {
      icon: Settings,
      question: "When can we expect measurable ROI from AI implementation?",
      answer:
        "Most real estate clients start seeing measurable ROI within 2–4 months — typically through faster lead response times, increased deal closures, and reduced operational costs via automation.",
    },
  ];

  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Subtle backdrop grid */}
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            Real Estate AI Solutions FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about using AI in real estate — from
            predictive pricing to automated lead engagement and property
            intelligence.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl px-6 py-2 shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              <AccordionTrigger className="flex items-center justify-between gap-4 text-left py-3 text-base font-semibold text-foreground hover:no-underline">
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

export default RealEstateFAQ;
