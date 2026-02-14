import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const AgenticAiUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured Agentic AI Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Unlocking Autonomous Intelligence with{" "}
            <span className="text-primary">Next-Gen Agentic AI</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore how our Agentic AI solutions help businesses automate
            multi-step workflows, enhance decision-making, and deploy adaptive
            autonomous systems that scale effortlessly across operations.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/usecase1.jpg"
              alt="AI Workflow Automation System"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Cross-Functional Workflow Agent
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Automating Multi-Department Processes with{" "}
              <span className="text-primary">Autonomous Workflow Agents</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We deployed a <strong>Workflow Orchestration Agent</strong> for a
              global enterprise to autonomously manage interdepartmental tasks:
              fetching data, initiating approvals, generating reports, notifying
              teams, and escalating issues. The agent operates across CRM, ERP,
              and internal systems without human intervention — reducing delays
              and eliminating manual coordination.
            </p>

            {/* Gradient Bullet List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Automates 12+ interconnected workflow steps end-to-end",
                "Cuts operational delays by up to 60%",
                "Real-time coordination across CRM, ERP & communication tools",
                "Zero manual follow-ups with autonomous reminders and escalations",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 flex-shrink-0 rounded-full bg-primary"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Request an Agentic AI Demo{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Decision Intelligence Agent
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Enhancing Strategic Decisions with a{" "}
              <span className="text-primary">
                Real-Time Reasoning & Planning Agent
              </span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We engineered a <strong>Decision Intelligence Agent</strong> for a
              fast-growing tech enterprise. This agent aggregates live metrics,
              forecasts outcomes, performs chain-of-thought reasoning, and
              autonomously recommends the optimal action. It becomes a strategic
              “AI Chief of Staff,” guiding leaders with data-backed decisions.
            </p>

            {/* Bullet List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Real-time evaluation of 50+ operational data signals",
                "Autonomous scenario planning and risk prediction",
                "Action recommendations delivered directly to leadership",
                "Adaptive learning that improves decisions over time",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 flex-shrink-0 rounded-full bg-primary"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Explore Agentic AI Solutions{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/usecase2.jpg"
              alt="AI Decision Intelligence System"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating AI Chat Preview */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Decision Agent</div>
              <p className="text-muted-foreground">
                “Based on current performance, initiating Strategy C yields the
                highest ROI with minimal operational risk. Shall I execute the
                first step?”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  User: Yes, proceed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgenticAiUseCases;
