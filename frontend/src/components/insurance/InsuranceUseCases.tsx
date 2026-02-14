import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const InsuranceUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Transforming Insurance Operations with{" "}
            <span className="text-primary">AI, Automation & Insight</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore how our intelligent insurance solutions streamline claims,
            enhance underwriting, and improve customer experience — turning
            complex processes into seamless, automated workflows.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/insurence2.jpg"
              alt="AI-Powered Claims Automation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Claims AI Automation
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Streamlining Claims Management with{" "}
              <span className="text-primary">AI-Powered Automation</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We implemented our <strong>Claims Intelligence Engine</strong> for
              a major insurance provider, automating the end-to-end claims
              process. The system validates claims, detects potential fraud, and
              prioritizes approvals — reducing manual workload and speeding up
              payouts with complete transparency.
            </p>

            {/* Vertical Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "70% reduction in claims processing time",
                "90% accuracy in fraud pattern detection",
                "Automated document verification and policy validation",
                "Improved customer satisfaction with instant status updates",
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
              Request a Demo <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Underwriting AI Agent
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Enhancing Policy Underwriting with{" "}
              <span className="text-primary">AI-Driven Decision Systems</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We developed an <strong>AI Underwriting Assistant</strong> to help
              insurers assess risk profiles more accurately and faster than ever
              before. By combining predictive analytics, customer history, and
              behavior patterns, the system supports real-time policy approvals
              and smarter decision-making.
            </p>

            {/* Professional Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Reduced policy approval time by 60%",
                "Dynamic pricing based on AI risk analysis",
                "Integrated with CRM and compliance systems",
                "Automated document review and approval tracking",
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
              Request a Demo <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/insurence4.jpg"
              alt="AI Underwriting Dashboard"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating chat overlay example */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Agent</div>
              <p className="text-muted-foreground">
                “Applicant’s health risk is low, income verified, credit score
                810. Recommend policy approval with premium adjustment of -8%.”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  Underwriter: Approve
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceUseCases;
