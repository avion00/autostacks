import {
  Bot,
  FileText,
  ShieldCheck,
  Scale,
  Coins,
  CreditCard,
  LineChart,
  Database,
  BarChart3,
  MessageSquare,
  ClipboardList,
  Lock,
  Users,
  Brain,
  Building,
  TimerReset,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "AI Claims Processing",
    desc: "Automate claims intake, document validation, and fraud detection using NLP and image recognition to accelerate payouts and minimize errors.",
    icon: FileText,
  },
  {
    title: "Predictive Risk Assessment",
    desc: "Leverage machine learning models to evaluate customer risk profiles, forecast claim probability, and enhance underwriting precision.",
    icon: LineChart,
  },
  {
    title: "Underwriting Intelligence",
    desc: "AI-powered scoring systems for dynamic pricing, policy recommendations, and compliance-based approval workflows.",
    icon: Scale,
  },
  {
    title: "Fraud Detection Systems",
    desc: "Detect anomalies in claim patterns, cross-verify historical data, and flag suspicious activity in real time with explainable AI models.",
    icon: ShieldCheck,
  },
  {
    title: "Customer Support Chatbots",
    desc: "Conversational AI assistants to handle policy queries, status tracking, and personalized recommendations across chat, WhatsApp, and email.",
    icon: Bot,
  },
  {
    title: "Policy Lifecycle Automation",
    desc: "Automate renewals, cancellations, endorsements, and policy document generation through secure workflow automation and e-sign integration.",
    icon: ClipboardList,
  },
  {
    title: "Regulatory & Compliance AI",
    desc: "Ensure GDPR, HIPAA, and ISO compliance with automated audit trails, anomaly alerts, and document classification pipelines.",
    icon: Lock,
  },
  {
    title: "Claims Analytics Dashboard",
    desc: "Unified dashboards showing claim trends, settlement speed, loss ratios, and agent performance powered by real-time analytics.",
    icon: BarChart3,
  },
  {
    title: "Customer Segmentation & Retention",
    desc: "AI models that identify high-value customers, predict churn risk, and optimize communication strategies for better retention.",
    icon: Users,
  },
  {
    title: "Data Integration & APIs",
    desc: "Seamless connectors for CRM, core insurance systems, and external data sources — ensuring unified data flow and real-time insights.",
    icon: Database,
  },
  {
    title: "Financial Forecasting & Pricing",
    desc: "AI-driven premium modeling, reinsurance optimization, and profitability forecasting for actuarial and finance teams.",
    icon: Coins,
  },
  {
    title: "Process Automation & Efficiency",
    desc: "Intelligent RPA bots that manage back-office operations, document routing, and case escalations to cut manual workload by 50%+.",
    icon: TimerReset,
  },
];

const InsuranceExpertise = () => {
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
            Expertise in <span className="text-primary">Insurance AI</span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI-powered claims and underwriting to predictive risk modeling
            and intelligent automation — we design{" "}
            <strong>production-grade</strong> insurance systems that increase
            efficiency, transparency, and profitability.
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

              {/* Subtle footer chip */}
              <div className="mt-5">
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground border border-border rounded-full px-3 py-1 bg-background/60">
                  <Building className="h-3.5 w-3.5" />
                  Built for modern insurance enterprises
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Small closing note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need something not listed? We tailor AI models, automations, and
          integrations to your underwriting, claims, and compliance workflows.
        </div>
      </div>
    </section>
  );
};

export default InsuranceExpertise;
