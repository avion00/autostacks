import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  Bot,
  Stethoscope,
  HeartPulse,
  FileText,
  ShieldCheck,
  Database,
  Activity,
  Brain,
} from "lucide-react";

const HealthcareFAQ = () => {
  const faqs = [
    {
      icon: Brain,
      question: "How is AI transforming modern healthcare delivery?",
      answer:
        "AI assists clinicians with faster, more accurate diagnoses, automates administrative tasks, and predicts patient risks before complications occur. From radiology to patient triage, it’s helping providers deliver safer, data-driven care.",
    },
    {
      icon: Stethoscope,
      question:
        "Can AI improve the patient experience in hospitals or clinics?",
      answer:
        "Yes. AI chatbots, virtual assistants, and predictive scheduling reduce wait times, streamline intake, and provide real-time health guidance — allowing patients to access personalized support anytime, anywhere.",
    },
    {
      icon: FileText,
      question: "How does AI help with medical documentation and billing?",
      answer:
        "Natural Language Processing (NLP) automatically summarizes physician notes, generates clinical codes (ICD/CPT), and validates claims for accuracy. This reduces administrative burden and accelerates reimbursement cycles.",
    },
    {
      icon: Activity,
      question:
        "Can AI detect early signs of disease or patient deterioration?",
      answer:
        "Absolutely. Predictive analytics models monitor vitals, lab data, and medical history to flag anomalies — allowing clinicians to intervene earlier and improve patient outcomes, especially for chronic and critical care cases.",
    },
    {
      icon: Database,
      question: "Will AI integrate with our existing EHR or hospital systems?",
      answer:
        "Yes. Our AI tools securely integrate with Epic, Cerner, or any FHIR-compliant EHR via APIs and data connectors, ensuring seamless interoperability without replacing your existing systems.",
    },
    {
      icon: Cpu,
      question: "Is AI safe and compliant for healthcare data usage?",
      answer:
        "All AI deployments follow HIPAA, GDPR, and HL7/FHIR standards. We implement robust encryption, access control, and anonymization to ensure data privacy and regulatory compliance at every layer.",
    },
    {
      icon: ShieldCheck,
      question: "How reliable are AI decisions in clinical environments?",
      answer:
        "Our AI models are clinically validated, human-in-the-loop, and continuously retrained with real-world data. They provide decision support — not replacement — ensuring clinicians retain full authority and oversight.",
    },
    {
      icon: Bot,
      question: "How long does it take to deploy AI in a healthcare setting?",
      answer:
        "Implementation typically starts with a discovery phase to identify priority use cases like documentation automation or triage. Pilot deployments can go live within 4–8 weeks, with measurable results in just a few months.",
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
            Healthcare AI Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about integrating AI into clinical,
            operational, and administrative healthcare workflows.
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

export default HealthcareFAQ;
