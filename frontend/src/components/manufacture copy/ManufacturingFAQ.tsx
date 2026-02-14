import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  Bot,
  Factory,
  Workflow,
  Settings,
  Layers,
  Database,
  ShieldCheck,
} from "lucide-react";

const ManufacturingFAQ = () => {
  const faqs = [
    {
      icon: Cpu,
      question: "What impact can AI make in reducing factory inefficiencies?",
      answer:
        "AI analyzes production and sensor data to identify performance bottlenecks, predict equipment failures, and recommend optimal production scheduling — minimizing downtime, cutting costs, and improving yield consistency.",
    },
    {
      icon: Layers,
      question: "How can AI assist in product design and simulation?",
      answer:
        "AI-driven generative design and digital twins simulate thousands of configurations virtually, optimizing for cost, materials, and performance. This enables faster innovation cycles and reduces prototyping costs.",
    },
    {
      icon: Workflow,
      question:
        "How do we start implementing AI in our manufacturing environment?",
      answer:
        "We start with a discovery workshop to assess your current systems, data maturity, and automation gaps. Then we build pilot models (e.g., predictive maintenance or quality vision) and scale up with MES/ERP integration.",
    },
    {
      icon: Database,
      question: "Can AI integrate with legacy systems like ERP, MES, or SCADA?",
      answer:
        "Yes. We build lightweight middleware that connects AI engines to legacy infrastructure via APIs, OPC-UA, or data brokers — allowing you to modernize workflows without expensive system replacements.",
    },
    {
      icon: Bot,
      question: "What AI technologies are most effective in manufacturing?",
      answer:
        "Machine Learning, Computer Vision, and Digital Twin modeling drive the biggest gains. Natural Language AI powers copilots for maintenance, logistics, and production reporting automation.",
    },
    {
      icon: Factory,
      question:
        "Can AI enhance supply chain visibility and demand forecasting?",
      answer:
        "Absolutely. AI-powered forecasting models combine sales, supplier, and market signals to dynamically adjust production and inventory levels, preventing both overproduction and shortages.",
    },
    {
      icon: ShieldCheck,
      question: "Is AI reliable and secure for mission-critical production?",
      answer:
        "Yes. We deploy models with redundancy, continuous monitoring, and retraining pipelines to maintain accuracy and uptime, all within strict ISO 27001 and cybersecurity compliance frameworks.",
    },
    {
      icon: Settings,
      question: "How long does it take to see ROI after AI implementation?",
      answer:
        "Most clients begin seeing measurable ROI — in reduced downtime, increased OEE, and lower scrap rates — within 3–6 months of deploying their first AI pilot into production.",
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
            Manufacturing AI Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about integrating AI in industrial and
            manufacturing environments.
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
                {/* Left: Icon + Question */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span>{question}</span>
                </div>

                {/* Right: Chevron handled by AccordionTrigger automatically */}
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

export default ManufacturingFAQ;
