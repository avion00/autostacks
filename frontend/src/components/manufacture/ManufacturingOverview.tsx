import { CheckCircle } from "lucide-react";

const ManufacturingOverview = () => {
  const highlights = [
    "Predictive maintenance using machine learning models",
    "AI-driven quality assurance and defect detection",
    "Digital twin simulations for process optimization",
    "Intelligent supply chain and inventory management",
    "Real-time production analytics dashboards",
    "Automated quoting and resource allocation systems",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Optional background gradient or texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            We Help Optimize Manufacturing Production Cycles for{" "}
            <span className="text-primary">Maximum Efficiency & ROI</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We enable manufacturers to integrate{" "}
            <strong>AI and automation</strong> into their operations for
            unparalleled scalability, precision, and innovation. Our solutions
            leverage{" "}
            <strong>
              machine learning, computer vision, and IoT analytics
            </strong>{" "}
            to reduce costs, eliminate inefficiencies, and maximize throughput.
          </p>
        </div>

        {/* Expanded Overview Text */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            From predictive maintenance to intelligent quality assurance, we
            combine data-driven insights and automation technologies to
            streamline production pipelines. Our manufacturing AI systems are
            designed to ensure minimal downtime, consistent product quality, and
            optimal utilization of resources.
          </p>
          <p>
            Whether you’re transforming your factory floor with{" "}
            <strong>AI-powered robotics</strong> or adopting{" "}
            <strong>digital twin simulations</strong> for process optimization,
            our solutions help you achieve sustainable, measurable growth across
            all manufacturing verticals.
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
          Our scalable AI architecture empowers manufacturers to achieve{" "}
          <span className="text-foreground font-medium">
            higher ROI, reduced waste,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            data-driven decision-making
          </span>{" "}
          — putting innovation and performance at the core of every production
          cycle.
        </div>
      </div>
    </section>
  );
};

export default ManufacturingOverview;
