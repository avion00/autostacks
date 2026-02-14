import { CheckCircle } from "lucide-react";

const InsuranceOverview = () => {
  const highlights = [
    "AI-powered claim processing and fraud detection",
    "Predictive analytics for customer risk assessment",
    "Automated policy generation and renewal workflows",
    "Smart chatbots for 24/7 customer assistance",
    "Data-driven underwriting and premium optimization",
    "Integrated CRM and document automation systems",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Optional background gradient or texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            We Help Insurance Companies Automate Workflows for{" "}
            <span className="text-primary">Efficiency, Accuracy & Growth</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We empower insurers to modernize operations through{" "}
            <strong>AI and intelligent automation</strong>. Our tailored
            solutions streamline claim handling, customer communication, and
            policy management — enabling insurance providers to deliver faster,
            more transparent, and data-driven services.
          </p>
        </div>

        {/* Expanded Overview Text */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            From <strong>automated claim validation</strong> to{" "}
            <strong>predictive fraud detection</strong>, our AI systems help
            insurers minimize manual effort while maximizing accuracy. We use
            advanced analytics and natural language models to ensure every
            client interaction is efficient, compliant, and personalized.
          </p>
          <p>
            Whether you're optimizing your <strong>underwriting process</strong>{" "}
            or building <strong>AI-driven customer support bots</strong>, our
            technologies help transform traditional insurance workflows into
            scalable, intelligent ecosystems — delivering measurable
            improvements in speed, cost, and satisfaction.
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
          Our AI-driven insurance solutions enable{" "}
          <span className="text-foreground font-medium">
            faster claims, smarter underwriting,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            superior customer experiences
          </span>
          — helping insurers stay competitive in a rapidly evolving digital
          landscape.
        </div>
      </div>
    </section>
  );
};

export default InsuranceOverview;
