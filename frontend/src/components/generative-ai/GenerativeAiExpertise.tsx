import {
  PenTool,
  Bot,
  Images,
  FileCog,
  Sparkles,
  Code,
  Database,
  Layers,
  Brain,
  Presentation,
  LineChart,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Content Generation Engines",
    desc: "AI models for creating product content, blogs, ads, scripts, captions, and enterprise messaging.",
    icon: PenTool,
  },
  {
    title: "AI Personas & Chat Experiences",
    desc: "Conversational agents with brand-specific tone, style, and context memory.",
    icon: Bot,
  },
  {
    title: "Image & Design Generation",
    desc: "AI-generated graphics, banners, mockups, and creative visual assets.",
    icon: Images,
  },
  {
    title: "Automated Document Pipelines",
    desc: "GenAI systems for dynamic proposals, reports, contracts, and form generation.",
    icon: FileCog,
  },
  {
    title: "Knowledge Assistants",
    desc: "Internal AI assistants that answer questions, search documents, and summarize instantly.",
    icon: Database,
  },
  {
    title: "Multimodal AI Systems",
    desc: "AI that understands text, images, PDFs, and audio for richer workflows.",
    icon: Layers,
  },
  {
    title: "Reasoning & Planning Models",
    desc: "Tools that help businesses analyze data and generate intelligent recommendations.",
    icon: Brain,
  },
  {
    title: "Presentation & Deck Generator",
    desc: "LLMs that turn notes or briefs into branded slides with content and visuals.",
    icon: Presentation,
  },
  {
    title: "Insight & Analysis Generation",
    desc: "GenAI models for summarizing analytics, generating insights, and automating reporting.",
    icon: LineChart,
  },
];

const GenerativeAiExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Expertise in <span className="text-primary">Generative AI</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We build production-grade generative AI solutions that enhance
            creativity, accelerate workflows, and elevate business performance
            across industries.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border/70 bg-card/80 p-6 backdrop-blur-sm shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="text-primary h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold">{title}</h3>
              </div>

              <p className="mt-3 text-sm text-muted-foreground">{desc}</p>

              <div className="mt-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-background/60 border border-border rounded-full text-xs text-muted-foreground">
                  <Sparkles className="h-3.5" /> Powered by GenAI Models
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-sm text-muted-foreground pt-6">
          Need a tailor-made GenAI solution? We build custom models, pipelines,
          and integrations for any business workflow.
        </div>
      </div>
    </section>
  );
};

export default GenerativeAiExpertise;
