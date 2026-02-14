import { CheckCircle } from "lucide-react";

const RealEstateOverview = () => {
  const highlights = [
    "AI-powered property valuation and market forecasting",
    "Automated lead qualification and response systems",
    "Predictive investment insights and ROI analysis",
    "Smart CRM for buyer-seller communication tracking",
    "Real-time property and pricing analytics dashboard",
    "Automated document management and deal workflows",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Optional background gradient or texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            We Help Real Estate Businesses Scale with{" "}
            <span className="text-primary">AI & Automation</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We empower real estate developers, brokers, and property managers to
            leverage <strong>AI and intelligent automation</strong> for smarter
            operations, faster deals, and higher client satisfaction. Our
            systems integrate <strong>predictive analytics</strong> and{" "}
            <strong>automation tools</strong> to optimize every step of the
            property lifecycle.
          </p>
        </div>

        {/* Expanded Overview Text */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            From <strong>automated lead handling</strong> to{" "}
            <strong>AI-powered property recommendations</strong>, we help real
            estate companies save time, boost engagement, and make faster
            decisions. Our solutions bring data-driven clarity to property
            management, sales funnels, and investment forecasting.
          </p>
          <p>
            Whether you're managing a real estate portfolio, running a brokerage
            team, or marketing new developments, our tools enable{" "}
            <strong>data-backed decisions</strong> and{" "}
            <strong>automated workflows</strong> — helping you achieve
            sustainable growth and superior client experience.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-left bg-background/60 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/40 transition-all"
            >
              <div className="flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <p className="text-muted-foreground text-base leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our AI-driven platforms help real estate companies achieve{" "}
          <span className="text-foreground font-medium">
            higher sales conversion, optimized portfolios,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            intelligent investment decisions
          </span>{" "}
          — bringing innovation and efficiency to every property transaction.
        </div>
      </div>
    </section>
  );
};

export default RealEstateOverview;
