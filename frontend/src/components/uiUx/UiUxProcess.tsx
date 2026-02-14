import {
  Search,
  Lightbulb,
  SquarePen,
  Layers,
  Sparkles,
  Handshake,
} from "lucide-react";

const STEPS = [
  {
    title: "1. Discovery & Strategy",
    desc: "We dive deep into your business, users, and goals to craft a clear UX strategy and product vision.",
    icon: Lightbulb,
  },
  {
    title: "2. User Research & Analysis",
    desc: "We conduct competitor analysis, persona mapping, journey flows, and usability studies to inform direction.",
    icon: Search,
  },
  {
    title: "3. Wireframes & Information Architecture",
    desc: "We structure your product with logical flows, wireframes, and layouts built for clarity and easy navigation.",
    icon: Layers,
  },
  {
    title: "4. UI Visual Design & Branding",
    desc: "We create stunning, modern, pixel-perfect user interfaces that align with your brand identity and voice.",
    icon: SquarePen,
  },
  {
    title: "5. Interactive Prototyping",
    desc: "We bring designs to life with interactive prototypes that feel real — ideal for testing and stakeholder review.",
    icon: Sparkles,
  },
  {
    title: "6. Developer Handoff & Support",
    desc: "We deliver design systems, Figma specs, assets, and provide continuous support during the development stage.",
    icon: Handshake,
  },
];

const UiUxProcess = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold tracking-wide">
            Our Process
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            A Complete UI/UX Workflow Designed for
            <span className="text-primary"> High-Performance Products</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our systematic design process ensures clarity, speed, and quality —
            from the first concept to the final production-ready UI.
          </p>
        </div>

        {/* Timeline / Steps */}
        <div className="grid md:grid-cols-2 gap-10">
          {STEPS.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group border border-border bg-card/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="h-14 w-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          This structured, collaborative process ensures your users get a{" "}
          <span className="text-foreground font-medium">
            beautiful, intuitive, and impactful experience
          </span>{" "}
          — and your product reaches market faster with confidence.
        </div>
      </div>
    </section>
  );
};

export default UiUxProcess;
