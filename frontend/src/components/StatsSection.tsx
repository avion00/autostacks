import React from "react";
import {
  Users,
  Bot,
  Brain,
  Globe2,
  Smartphone,
  Cloud,
  Rocket,
  Trophy,
  Building2,
  LineChart,
  ShieldCheck,
  Timer,
} from "lucide-react";

const deliveryStats = [
  {
    icon: <Bot className="h-5 w-5 text-primary" />,
    value: "60+",
    label: "AI / ML Solutions Shipped",
    helper: "Production-grade chatbots, copilots, CV & NLP systems.",
  },
  {
    icon: <Brain className="h-5 w-5 text-primary" />,
    value: "30+",
    label: "Custom ML Models",
    helper: "Recommendation, forecasting, anomaly detection & more.",
  },
  {
    icon: <Rocket className="h-5 w-5 text-primary" />,
    value: "90 days",
    label: "Average Time‑to‑Value",
    helper: "From idea to live AI product in under a quarter.",
  },
];

const engineeringStats = [
  {
    icon: <Globe2 className="h-5 w-5 text-primary" />,
    value: "40+",
    label: "Web & Platform Builds",
    helper: "SaaS dashboards, portals, internal tools & APIs.",
  },
  {
    icon: <Smartphone className="h-5 w-5 text-primary" />,
    value: "25+",
    label: "Mobile Apps Launched",
    helper: "Consumer & enterprise apps across iOS / Android.",
  },
  {
    icon: <Cloud className="h-5 w-5 text-primary" />,
    value: "100%",
    label: "Cloud‑Native Deployments",
    helper: "AWS, Azure, GCP with CI/CD & observability.",
  },
];

const impactStats = [
  {
    icon: <LineChart className="h-5 w-5 text-primary" />,
    value: "up to 65%",
    label: "Ops Cost Reduction",
    helper: "Through automation, workflows and AI agents.",
  },
  {
    icon: <Timer className="h-5 w-5 text-primary" />,
    value: "10×",
    label: "Execution Speed",
    helper: "Faster experimentation & delivery cycles.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
    value: "99.9%",
    label: "Uptime on Managed Systems",
    helper: "Monitored, hardened and enterprise ready.",
  },
];

const metaStats = [
  {
    icon: <Users className="h-4 w-4 text-primary" />,
    value: "Senior‑heavy team of AI engineers, designers & PMs.",
  },
  {
    icon: <Building2 className="h-4 w-4 text-primary" />,
    value: "Projects delivered across finance, e‑commerce, SaaS, logistics & more.",
  },
  {
    icon: <Trophy className="h-4 w-4 text-primary" />,
    value: "Repeat partnerships and long‑term retainers with global clients.",
  },
];

const CompanyStats = () => {
  return (
    <section className="relative w-full py-20 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden">
      {/* Subtle blurred background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-primary/5 via-transparent to-primary/5 blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="text-center mb-14 space-y-3">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Proof in Real Projects
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
            AI Delivery, Engineering & Business Impact
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            AutoStacks blends AI, product and engineering to ship production systems –
            not prototypes. These numbers come from real client work and live platforms.
          </p>
        </div>

        {/* Three stat clusters */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* AI Delivery */}
          <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 flex flex-col gap-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  AI DELIVERY
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  How we ship intelligent systems into production.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {deliveryStats.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-3 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-foreground">
                        {item.value}
                      </span>
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.helper}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Engineering */}
          <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 flex flex-col gap-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  PRODUCT & ENGINEERING
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Platforms, apps and cloud that power AI experiences.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {engineeringStats.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-3 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-foreground">
                        {item.value}
                      </span>
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.helper}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Business Impact & Credibility */}
          <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-6 flex flex-col gap-5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  BUSINESS IMPACT
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Outcomes we help our partners hit and sustain.
                </p>
              </div>
            </div>

            <div className="grid gap-4 mb-4">
              {impactStats.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-3 py-3 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                    {item.icon}
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-semibold text-foreground">
                        {item.value}
                      </span>
                      <span className="text-xs uppercase tracking-wide text-muted-foreground">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.helper}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Meta bullets */}
            <div className="space-y-2 border-t border-border/60 pt-3 mt-auto">
              {metaStats.map((item, index) => (
                <div key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <div className="mt-0.5">
                    {item.icon}
                  </div>
                  <p className="leading-relaxed">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStats;
