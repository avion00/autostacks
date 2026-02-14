import {
  Bot,
  Building,
  Home,
  LineChart,
  MapPin,
  ClipboardList,
  Coins,
  Users,
  Database,
  Image,
  MessageSquare,
  ShieldCheck,
  Gauge,
  TimerReset,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "AI Lead Qualification & Chatbots",
    desc: "Smart AI assistants that engage leads instantly, qualify prospects, answer property queries, and book viewings — across web chat, WhatsApp, and email.",
    icon: Bot,
  },
  {
    title: "Predictive Property Valuation",
    desc: "Machine learning models analyze market trends, location data, and past transactions to estimate accurate property values in real time.",
    icon: LineChart,
  },
  {
    title: "Smart CRM & Automation",
    desc: "Automated CRM workflows for follow-ups, task reminders, and lead nurturing. Integrated analytics track deal stages and conversion health.",
    icon: Database,
  },
  {
    title: "AI Investment Insights",
    desc: "Predictive analytics that forecast ROI, rental yield, and capital appreciation — empowering data-backed investment decisions.",
    icon: Coins,
  },
  {
    title: "Virtual Property Visualization",
    desc: "AI-enhanced 3D tours and image generation for off-plan projects, improving engagement and shortening the buyer’s decision cycle.",
    icon: Image,
  },
  {
    title: "Dynamic Pricing Engine",
    desc: "AI models that adjust property pricing in real time based on demand, competition, seasonality, and location intelligence.",
    icon: Gauge,
  },
  {
    title: "Tenant & Property Management AI",
    desc: "Automated maintenance requests, tenant communication bots, rent tracking, and document workflows for property managers.",
    icon: ClipboardList,
  },
  {
    title: "Market Intelligence Dashboard",
    desc: "Unified analytics for market trends, occupancy rates, and demand signals across regions — powered by live real estate data feeds.",
    icon: Building,
  },
  {
    title: "Fraud & Compliance Detection",
    desc: "AI systems verify property documents, tenant backgrounds, and ownership details to ensure regulatory and financial compliance.",
    icon: ShieldCheck,
  },
  {
    title: "Location & Demand Forecasting",
    desc: "Predictive modeling identifies high-growth areas and future hotspots for investors using geospatial and demographic data.",
    icon: MapPin,
  },
  {
    title: "Smart Listing Optimization",
    desc: "AI analyzes engagement metrics and user behavior to optimize listing headlines, photos, and descriptions for better visibility.",
    icon: Home,
  },
  {
    title: "Client Sentiment Analysis",
    desc: "Natural Language Processing (NLP) tools evaluate customer feedback and communication tone to enhance agent performance.",
    icon: MessageSquare,
  },
];

const RealEstateExpertise = () => {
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
            Expertise in <span className="text-primary">Real Estate AI</span>{" "}
            Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI chatbots and predictive pricing to automated CRM systems and
            investment analytics — we build{" "}
            <strong>production-ready AI platforms</strong> that increase sales,
            efficiency, and portfolio performance for modern real estate
            businesses.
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
                  Built for modern real estate enterprises
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Small closing note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need something custom? We tailor AI models, automation tools, and data
          integrations for your real estate portfolio, CRM, or marketplace
          platform.
        </div>
      </div>
    </section>
  );
};

export default RealEstateExpertise;
