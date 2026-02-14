import {
  PenTool,
  MonitorSmartphone,
  Layers,
  Ruler,
  Sparkles,
  Palette,
  Workflow,
  LineChart,
  Component,
  MousePointerClick,
  Shapes,
  Type,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Web & App UI Design",
    desc: "High-fidelity UI design for websites, SaaS dashboards, mobile apps, and enterprise systems.",
    icon: MonitorSmartphone,
  },
  {
    title: "User Experience Architecture",
    desc: "Mapping journeys, interactions, and flows to deliver intuitive, frictionless experiences.",
    icon: Workflow,
  },
  {
    title: "Wireframes & Prototyping",
    desc: "Clickable prototypes and low-fidelity wireframes for rapid testing and validation.",
    icon: Layers,
  },
  {
    title: "Branding & Design Identity",
    desc: "Visual systems, brand guidelines, colors, typography, and component consistency across platforms.",
    icon: Palette,
  },
  {
    title: "Design Systems",
    desc: "Reusable UI kits, components, tokens, and scalable design libraries built for growth.",
    icon: Component,
  },
  {
    title: "Interaction & Motion Design",
    desc: "Micro-interactions, animations, and motion flows that create emotional impact and delight.",
    icon: Sparkles,
  },
  {
    title: "Usability Testing",
    desc: "User tests, heatmaps, feedback loops, and UX analysis for data-backed improvements.",
    icon: MousePointerClick,
  },
  {
    title: "Conversion-Driven UI",
    desc: "Landing pages, funnels, and interfaces optimized for sign-ups, purchases, and engagement.",
    icon: LineChart,
  },
  {
    title: "UX Research & Competitor Analysis",
    desc: "Personas, heuristics, market analysis, and benchmarking to understand user behavior deeply.",
    icon: Ruler,
  },
  {
    title: "Information Architecture",
    desc: "Organizing content, navigation, and hierarchy for clarity and faster decision-making.",
    icon: Shapes,
  },
  {
    title: "Typography & Layout Systems",
    desc: "Strong typographic hierarchy and modern grid systems for expressive visual storytelling.",
    icon: Type,
  },
  {
    title: "Creative Concept & Art Direction",
    desc: "Design narratives, aesthetic direction, and custom concept ideation for standout interfaces.",
    icon: PenTool,
  },
];

const UiUxExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Soft gradient background */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Full-Spectrum <span className="text-primary">UI/UX Design</span>{" "}
            Capabilities
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From branding to wireframes, prototypes to design systems — we offer
            end-to-end UI/UX services that help startups and enterprises design
            products with clarity, precision, and personality.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-lg hover:border-primary/40 hover:-translate-y-1"
            >
              {/* Icon & Title */}
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
              </div>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>

              <div className="mt-5">
                <span className="inline-block px-3 py-1 rounded-full text-xs text-muted-foreground border border-border bg-background/60">
                  UI/UX Expertise
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          Need something more custom? We create tailored design systems and
          workflows for complex products.
        </div>
      </div>
    </section>
  );
};

export default UiUxExpertise;
