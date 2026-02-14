import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const GenerativeAiUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Generative AI Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Transforming Workflows with{" "}
            <span className="text-primary">Generative Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore how Autostacks has built powerful GenAI systems that
            automate creativity, content operations, and business intelligence.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/usecase1.jpg"
              alt="Generative Content Automation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20" />
          </div>

          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase">
              eCommerce Content Automation
            </p>

            <h3 className="text-3xl font-bold">
              Scaling Product Content with{" "}
              <span className="text-primary">Generative Automation</span>
            </h3>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We built a generative pipeline for a global eCommerce brand that
              automatically generates product descriptions, SEO tags, and
              feature summaries based on images and SKU data.
            </p>

            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-primary rounded-full"></div>
              {[
                "1000+ product descriptions auto-generated daily",
                "Improved SEO ranking across key categories",
                "60% reduction in manual content creation time",
                "Image → description pipeline using multimodal AI",
              ].map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  {line}
                </li>
              ))}
            </ul>

            <Button variant="outline" className="rounded-full px-6 py-5">
              Request Demo <ChevronRight className="ml-2" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase">
              Personalized Document Generation
            </p>

            <h3 className="text-3xl font-bold">
              Automating Document Workflows with{" "}
              <span className="text-primary">GenAI Templates</span>
            </h3>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Autostacks developed a GenAI document engine that creates
              contracts, reports, proposals, and onboarding documents based on
              customer data, templates, and prompts — reducing turnaround time
              dramatically.
            </p>

            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-primary rounded-full"></div>
              {[
                "Auto-generated proposals & contracts in seconds",
                "Dynamic templates powered by LLM reasoning",
                "90% faster document turnaround",
                "Secure & compliant document storage",
              ].map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="w-2 h-2 mt-2 rounded-full bg-primary" />
                  {line}
                </li>
              ))}
            </ul>

            <Button variant="outline" className="rounded-full px-6 py-5">
              Explore GenAI Solutions <ChevronRight className="ml-2" />
            </Button>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/usecase2.jpg"
              alt="AI Document Automation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20" />

            <div className="absolute bottom-6 right-6 bg-background/90 backdrop-blur-md border border-border rounded-xl p-4 w-72">
              <div className="font-medium text-primary">
                AI Document Assistant
              </div>
              <p className="text-xs text-muted-foreground">
                “Your personalized proposal is ready with updated pricing and
                product benefits. Would you like me to export it as a PDF?”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenerativeAiUseCases;
