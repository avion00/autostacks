import { CheckCircle } from "lucide-react";

const HealthcareOverview = () => {
  const highlights = [
    "Predictive patient analytics for proactive care",
    "Automated medical coding and claims triage",
    "AI-powered clinical documentation and summarization",
    "Virtual assistants for patient communication and scheduling",
    "Real-time operational and staff performance dashboards",
    "Intelligent diagnostics and imaging support systems",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            We Help Healthcare Organizations Deliver{" "}
            <span className="text-primary">Smarter, Safer & Faster Care</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We empower hospitals, clinics, and medical networks to harness{" "}
            <strong>AI, automation, and predictive analytics</strong> —
            enhancing clinical accuracy, patient engagement, and administrative
            efficiency. Our AI-driven solutions help providers reduce costs,
            streamline workflows, and elevate care delivery at scale.
          </p>
        </div>

        {/* Expanded Overview */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            From patient data intelligence to automated clinical workflows, we
            design and deploy healthcare AI systems that enable faster
            decision-making, reduce diagnostic errors, and optimize hospital
            operations. Every solution is built with compliance, privacy, and
            interoperability at its core.
          </p>
          <p>
            Whether you're implementing{" "}
            <strong>AI-driven triage assistants</strong> for patient intake or
            integrating <strong>predictive analytics</strong> to forecast
            resource needs, our healthcare technology empowers organizations to
            deliver quality care efficiently and confidently.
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

        {/* Summary */}
        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our healthcare AI ecosystem drives{" "}
          <span className="text-foreground font-medium">
            improved patient outcomes,
          </span>{" "}
          <span className="text-foreground font-medium">
            reduced administrative burden,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            enhanced operational agility
          </span>{" "}
          — helping providers build a more connected, data-driven future of
          care.
        </div>
      </div>
    </section>
  );
};

export default HealthcareOverview;
