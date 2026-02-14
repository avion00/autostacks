import { CheckCircle } from "lucide-react";

const GenerativeAiOverview = () => {
  const highlights = [
    "AI-generated content, marketing assets & branding materials",
    "AI-driven product description & eCommerce content generation",
    "Automated data analysis, summarization & document creation",
    "Personalized customer interactions powered by GenAI",
    "Internal knowledge-base assistants & auto-training systems",
    "AI-powered design concepts, prototypes & UX enhancements",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            We Help Businesses Innovate with{" "}
            <span className="text-primary">Generative AI</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Autostacks enables companies to harness the power of large language
            models and generative technologies to automate workflows, enhance
            creativity, and deliver next-level customer experiences.
          </p>
        </div>

        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5">
          <p>
            From intelligent content creation to dynamic personalization and
            document automation, Generative AI unlocks new workflows and
            business capabilities. Our solutions integrate directly with your
            operational stack, creating efficiency and scalability without
            disruption.
          </p>
          <p>
            Whether you're building <strong>AI copilots</strong>, automated
            editorial pipelines, or next-gen customer experiences, our GenAI
            products accelerate innovation while maintaining brand accuracy and
            security.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-background/70 backdrop-blur-sm border border-border rounded-2xl p-6"
            >
              <CheckCircle className="text-primary mt-1" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>

        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our Generative AI systems help organizations produce{" "}
          <span className="font-medium text-foreground">faster content,</span>{" "}
          <span className="font-medium text-foreground">
            smarter automation,
          </span>{" "}
          and{" "}
          <span className="font-medium text-foreground">
            personalized experiences at scale.
          </span>
        </div>
      </div>
    </section>
  );
};

export default GenerativeAiOverview;
