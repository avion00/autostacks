import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  Bot,
  ShieldCheck,
  Workflow,
  Settings,
  Layers,
  Database,
  Scale,
} from "lucide-react";

const InsuranceFAQ = () => {
  const faqs = [
    {
      icon: Cpu,
      question: "How can AI transform insurance operations?",
      answer:
        "AI automates repetitive insurance processes such as claim validation, underwriting, and policy renewals. It analyzes customer data, detects anomalies, and assists agents with faster, data-driven decisions — improving accuracy and operational efficiency.",
    },
    {
      icon: Layers,
      question: "How does AI improve underwriting accuracy?",
      answer:
        "AI systems use predictive analytics to assess customer profiles, financial behavior, and risk data. This enables insurers to automate risk scoring and policy recommendations while maintaining regulatory compliance and consistent decision logic.",
    },
    {
      icon: Workflow,
      question: "How do we start implementing AI in our insurance company?",
      answer:
        "We begin with a discovery workshop to evaluate your existing workflows, data maturity, and system integrations. Then we build pilot AI models — such as claims automation or risk assessment — and gradually integrate them into your core insurance platform.",
    },
    {
      icon: Database,
      question: "Can AI integrate with legacy insurance systems or CRMs?",
      answer:
        "Yes. We design lightweight API connectors that link AI services with your CRM, core insurance, or policy admin systems. This allows smooth automation and analytics without disrupting your existing infrastructure.",
    },
    {
      icon: Bot,
      question: "What role do AI chatbots play in insurance?",
      answer:
        "AI chatbots assist customers with quote generation, policy inquiries, claims tracking, and renewals 24/7. They personalize communication, reduce support load, and improve customer satisfaction across chat, WhatsApp, and email channels.",
    },
    {
      icon: Scale,
      question: "Can AI help with fraud detection and compliance?",
      answer:
        "Absolutely. AI monitors claim patterns and cross-validates data to flag anomalies or suspicious cases in real time. Our models also support compliance with GDPR and insurance regulations through automated audit logs and explainable insights.",
    },
    {
      icon: ShieldCheck,
      question: "Is AI secure and reliable for sensitive insurance data?",
      answer:
        "Yes. We deploy AI models within secure, encrypted environments compliant with ISO 27001 and GDPR standards. Access controls, audit trails, and monitoring ensure full transparency and data protection.",
    },
    {
      icon: Settings,
      question: "How soon can we expect ROI after adopting AI?",
      answer:
        "Most insurers begin seeing measurable ROI within 3–6 months — through reduced claim cycle times, higher underwriting accuracy, improved retention, and 24/7 customer support automation.",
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
            Insurance AI Solutions FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about adopting AI for insurance — from
            underwriting automation to customer experience transformation.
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

export default InsuranceFAQ;
