import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Bot,
  Brain,
  Cpu,
  Workflow,
  Database,
  ShieldCheck,
  Network,
  LineChart,
} from "lucide-react";

const AgenticAiFAQ = () => {
  const faqs = [
    {
      icon: Brain,
      question:
        "What makes Agentic AI different from traditional AI or chatbots?",
      answer:
        "Agentic AI goes beyond answering questions — it autonomously plans, reasons, and executes multi-step tasks. These agents can access tools, integrate with business systems, trigger workflows, and make data-informed decisions with minimal human input.",
    },
    {
      icon: Workflow,
      question: "Can Agentic AI automate full workflows across departments?",
      answer:
        "Yes. Agentic AI can coordinate tasks between teams, automate approvals, retrieve and update data across software systems, send notifications, escalate issues, and complete multi-step processes end-to-end — fully autonomously.",
    },
    {
      icon: Cpu,
      question: "How do Agentic AI systems learn and improve over time?",
      answer:
        "Agents use memory, feedback loops, and reinforcement-style optimization to refine their actions. They learn from previous tasks, user interactions, and outcomes — enabling smarter behavior and improved decision-making over time.",
    },
    {
      icon: Database,
      question:
        "Can Agentic AI integrate with our existing tools or databases?",
      answer:
        "Absolutely. Our agents can connect securely to CRMs, ERPs, SaaS tools, APIs, and internal databases. They can read, write, trigger actions, and orchestrate complex workflows — without replacing your existing systems.",
    },
    {
      icon: ShieldCheck,
      question:
        "Is Agentic AI secure for enterprise workflows and sensitive data?",
      answer:
        "Yes. We deploy agents within encrypted, access-controlled environments aligned with SOC2, GDPR, and enterprise-grade security requirements. Agents operate with strict role-based permissions and detailed audit logs.",
    },
    {
      icon: Network,
      question: "Can multiple AI agents collaborate on complex tasks?",
      answer:
        "Yes. Multi-agent systems allow specialized agents to work together — one agent handles research, another triggers system actions, another analyzes data — creating a coordinated, scalable AI workforce.",
    },
    {
      icon: LineChart,
      question: "How quickly can businesses see ROI from Agentic AI?",
      answer:
        "Most organizations see meaningful ROI within 1–3 months. Savings come from reduced manual work, faster execution times, fewer errors, and automated reporting. High-impact workflows can deliver ROI even faster.",
    },
    {
      icon: Bot,
      question: "How long does it take to deploy an Agentic AI solution?",
      answer:
        "Most deployments begin with a 1–2 week discovery phase. Initial pilot agents can go live within 4–6 weeks, depending on integration complexity. Fully scaled multi-agent systems can be expanded over time with minimal friction.",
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
            Agentic AI Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about deploying autonomous AI agents for
            workflow automation, decision-making, and enterprise operations.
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

export default AgenticAiFAQ;
