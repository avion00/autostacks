import {
  Bot,
  Brain,
  MessageSquare,
  Workflow,
  BarChart3,
  Smartphone,
  Headphones,
  Mail,
  Globe2,
  FileSearch,
  ShieldCheck,
  Boxes,
  TimerReset,
  Users,
  FileText,
  Network,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Autonomous Sales AI Agents",
    desc: "Conversational AI that understands intent, qualifies leads, recommends products, and drives conversions across web & messaging platforms.",
    icon: Bot,
  },
  {
    title: "24/7 Customer Support Automation",
    desc: "Instant answers to FAQs, product queries, troubleshooting steps, and documentation retrieval with seamless human handoff.",
    icon: Headphones,
  },
  {
    title: "Omnichannel Chat Integration",
    desc: "Deploy on WhatsApp, Instagram, Facebook Messenger, Web Chat, Email, Telegram, and SMS — fully synced.",
    icon: Globe2,
  },
  {
    title: "AI Training on Your Knowledge Base",
    desc: "Real-time RAG with documents, websites, FAQs, PDFs, and API data to deliver accurate, up-to-date responses.",
    icon: FileSearch,
  },
  {
    title: "AI Appointment & Scheduling Agent",
    desc: "Bots that schedule appointments, send reminders, manage calendars, and reduce no-shows for clinics, services & sales teams.",
    icon: TimerReset,
  },
  {
    title: "Internal HR & IT Helpdesk Bots",
    desc: "AI assistants that manage employee queries, IT troubleshooting, policy questions, onboarding, and workflow tasks.",
    icon: Users,
  },
  {
    title: "AI Email Response Agent",
    desc: "Handle inbound emails with automated triage, draft replies, categorize, and push updates to CRMs & ticketing tools.",
    icon: Mail,
  },
  {
    title: "Conversational Workflow Automation",
    desc: "Bots trigger actions: create tickets, update CRMs, send quotes, generate docs, fetch APIs, or run custom processes.",
    icon: Workflow,
  },
  {
    title: "Intelligent Lead Routing & Scoring",
    desc: "AI ranks prospects based on intent, behavior, budget, urgency, and automatically routes them to the right team.",
    icon: BarChart3,
  },
  {
    title: "Multilingual AI Communication",
    desc: "40+ languages with native-level fluency — perfect for global customer support and localized experiences.",
    icon: MessageSquare,
  },
  {
    title: "Voice AI Agents",
    desc: "Phone-call bots that sound natural, handle inbound calls, gather details, and route conversations in real time.",
    icon: Smartphone,
  },
  {
    title: "Document Automation & Forms",
    desc: "Bots auto-fill forms, generate proposals, produce contracts, and create summaries using business data.",
    icon: FileText,
  },
  {
    title: "Secure Authentication & Permissions",
    desc: "Role-based access, token validation, GDPR/HIPAA-ready data handling with enterprise-grade security.",
    icon: ShieldCheck,
  },
  {
    title: "E-commerce & Order Management Bots",
    desc: "Bots track orders, recover abandoned carts, recommend products, and process returns or queries instantly.",
    icon: Boxes,
  },
  {
    title: "Enterprise System Integrations",
    desc: "Connect seamlessly with CRMs, ERPs, calendars, marketing tools, analytics platforms, and custom APIs.",
    icon: Network,
  },
];

const AiChatbotExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Full-Stack Expertise in{" "}
            <span className="text-primary">AI-Powered Chatbots</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Autostacks builds robust, intelligent, secure AI chat systems that
            transform how businesses communicate. From lead generation to
            support automation, our chatbots integrate deeply with your systems
            and deliver real, measurable business impact.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
            >
              {/* Icon + Title */}
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" />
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
                  Powered by enterprise LLMs
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need a custom workflow or industry-specific chatbot? We build fully
          tailored AI agents for your business.
        </div>
      </div>
    </section>
  );
};

export default AiChatbotExpertise;
