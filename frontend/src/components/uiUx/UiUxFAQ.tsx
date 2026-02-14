import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  PenTool,
  Layout,
  FileText,
  Layers,
  Timer,
  Palette,
  Component,
  Users,
} from "lucide-react";

const FAQS = [
  {
    icon: Layout,
    question: "What’s included in your UI/UX design services?",
    answer:
      "Our UI/UX service includes discovery, research, wireframes, high-fidelity UI, interactive prototypes, design systems, component libraries, typography scale, iconography, and all production-ready assets delivered in Figma.",
  },
  {
    icon: Timer,
    question: "How long does it take to design a full project?",
    answer:
      "Timelines vary by complexity. A standard mobile app or SaaS platform typically takes 2–6 weeks. Larger enterprise systems may require 6–10 weeks. We follow an iterative design cycle with weekly deliverables.",
  },
  {
    icon: Component,
    question: "Do you build full design systems (Figma components)?",
    answer:
      "Yes. We create scalable design systems including color tokens, spacing rules, grids, typography, interactive states, reusable components, and documentation to ensure brand consistency across every platform.",
  },
  {
    icon: FileText,
    question: "Will we receive the final editable files?",
    answer:
      "Absolutely. All final deliverables — Figma source files, prototypes, design systems, icons, illustrations, and brand assets — are fully shared with your team for ongoing use and development.",
  },
  {
    icon: Layers,
    question: "Do you create wireframes before the final UI design?",
    answer:
      "Yes. Wireframes are an essential step. We map out structure, flows, hierarchy, and functionality before designing the visual interface. This ensures clarity and alignment from the start.",
  },
  {
    icon: Users,
    question: "Do you conduct user testing or research?",
    answer:
      "Yes. We run surveys, usability tests, competitor audits, heuristic evaluations, and persona discovery sessions. These insights guide our design decisions for maximum usability and engagement.",
  },
  {
    icon: Palette,
    question: "Can you also handle branding and visual identity?",
    answer:
      "Yes. We provide full branding services — logo, palette, typography systems, icon style, and brand guidelines — ensuring your product has a cohesive and unique visual identity.",
  },
  {
    icon: PenTool,
    question: "Do you support the development team after design?",
    answer:
      "Yes. We assist developers with assets, specs, responsive rules, component notes, and ongoing design checks. We ensure perfect implementation of the final product.",
  },
];

const UiUxFAQ = () => {
  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* subtle background grid */}
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            UI/UX Design Services — FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our design workflow, deliverables,
            timelines, support, and process.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {FAQS.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl px-6 py-2 shadow-sm hover:border-primary/40 hover:shadow-md transition-all duration-200"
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

export default UiUxFAQ;
