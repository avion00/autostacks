import { CheckCircle } from "lucide-react";

const AgenticAiOverview = () => {
  const highlights = [
    "Autonomous workflow execution across departments",
    "Real-time decision intelligence powered by reasoning models",
    "AI agents that adapt, learn, and optimize continuously",
    "Seamless integration with your existing tools and platforms",
    "Instant task automation with multi-step autonomous actions",
    "Secure, compliant, and scalable agentic AI ecosystems",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            Unlock Smarter Work with{" "}
            <span className="text-primary">Agentic AI</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Elevate knowledge sharing, simplify task automation, and improve
            collaboration by deploying <strong>AI agents</strong> that plan,
            reason, and act autonomously. Our agentic ecosystems empower teams
            to achieve higher productivity without disrupting existing
            workflows.
          </p>
        </div>

        {/* Expanded Overview */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            Agentic AI transforms traditional operations by orchestrating
            multi-step tasks, analyzing real-time signals, and autonomously
            implementing decisions. Whether it’s workflow automation, data
            analysis, or system coordination, AI agents operate as intelligent
            digital teammates that accelerate execution and reduce manual
            effort.
          </p>

          <p>
            From <strong>adaptive learning agents</strong> to{" "}
            <strong>reasoning-driven automation</strong>, we design systems
            capable of continuous improvement. These agents evolve with your
            business needs, integrate across platforms, and deliver consistent,
            scalable performance at every stage of operational growth.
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
          Our Agentic AI ecosystem enhances{" "}
          <span className="text-foreground font-medium">productivity,</span>{" "}
          <span className="text-foreground font-medium">decision-making,</span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            operational agility
          </span>{" "}
          — enabling organizations to scale with intelligent autonomy and
          minimal human overhead.
        </div>
      </div>
    </section>
  );
};

export default AgenticAiOverview;
