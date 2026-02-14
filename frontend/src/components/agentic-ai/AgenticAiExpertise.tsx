import {
  Bot,
  Workflow,
  BrainCircuit,
  Brain,
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  LineChart,
  PlugZap,
  FileCog,
  ServerCog,
  Network,
  Orbit,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Autonomous Workflow Agents",
    desc: "AI agents that plan, reason, and execute multi-step tasks across your systems — handling operations end-to-end without human intervention.",
    icon: Workflow,
  },
  {
    title: "Decision Intelligence Engines",
    desc: "Chain-of-thought and self-reflective reasoning models that analyze signals, predict outcomes, and autonomously recommend or execute optimal actions.",
    icon: BrainCircuit,
  },
  {
    title: "Memory-Enhanced AI Agents",
    desc: "Short-term and long-term agent memory to retain context, learn preferences, and improve decisions over time across different workflows.",
    icon: Layers,
  },
  {
    title: "Tool-Using AI Systems",
    desc: "Agents that connect to CRMs, ERPs, APIs, internal apps, and third-party tools — reading, writing, triggering, and orchestrating complex actions.",
    icon: PlugZap,
  },
  {
    title: "Knowledge & Data Integration",
    desc: "Unified access to documents, databases, and internal knowledge sources for accurate retrieval, summarization, and autonomous decision-making.",
    icon: Database,
  },
  {
    title: "Process Automation & Orchestration",
    desc: "Agentic automation that coordinates approvals, syncs data across platforms, manages errors, and handles escalations automatically.",
    icon: FileCog,
  },
  {
    title: "Adaptive Learning Agents",
    desc: "Agents that evolve with usage — improving workflows, adjusting strategies, and refining actions through reinforcement and feedback loops.",
    icon: Orbit,
  },
  {
    title: "Enterprise-Grade Security & Compliance",
    desc: "Robust controls including audit trails, RBAC, encrypted data flows, and SOC2/GDPR-aligned agent execution environments.",
    icon: ShieldCheck,
  },
  {
    title: "Planning & Multi-Agent Collaboration",
    desc: "Agents that collaborate, delegate tasks, and coordinate actions with other agents for faster and more scalable execution.",
    icon: Network,
  },
  {
    title: "System Integration Agents",
    desc: "Middleware agents that connect legacy systems, APIs, microservices, and cloud platforms to create unified, automated environments.",
    icon: ServerCog,
  },
  {
    title: "Analytics & Monitoring Agents",
    desc: "Autonomous agents that track KPIs, generate insights, create reports, and proactively alert teams to anomalies or opportunities.",
    icon: LineChart,
  },
  {
    title: "Cognitive Reasoning Models",
    desc: "LLM-powered reasoning with structured thinking, self-critique, and multi-step problem solving — enabling agents to operate intelligently and reliably.",
    icon: Brain,
  },
];

const AgenticAiExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Expertise in <span className="text-primary">Agentic AI</span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From autonomous workflow execution to reasoning engines, multi-agent
            coordination, and secure enterprise integrations — we build{" "}
            <strong>agentic AI ecosystems</strong>
            that operate, learn, and scale with minimal human oversight.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Icon + Title */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>

              {/* Footer Chip */}
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-full px-3 py-1 bg-background/60">
                  <Bot className="h-3.5 w-3.5" />
                  Powered by Autonomous Agents
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Small Closing Note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need a custom agent? We build tailored autonomous systems for your
          tools, workflows, and enterprise environment.
        </div>
      </div>
    </section>
  );
};

export default AgenticAiExpertise;
