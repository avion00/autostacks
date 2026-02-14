import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const ManufacturingUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Accelerating Manufacturing Performance with
            <span className="text-primary">AI, Engineered for Success</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover how we’ve implemented AI to revolutionize engineering,
            operations, and production workflows — transforming complexity into
            efficiency for leading manufacturers.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/manufacture/manufacturing2.jpeg"
              alt="AI-powered CAD to BOM"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              CAD to BOM Automation
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Transforming Engineering Workflows with{" "}
              <span className="text-primary">AI-Powered CAD to BOM</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We implemented our <strong>AI Blueprint Classifier</strong> for a
              mid-sized U.S. manufacturer, converting complex CAD drawings into
              production-ready BOMs. The system automates labeling, ensures GD&T
              compliance, and reduces manual errors — improving design
              validation and speeding project planning.
            </p>

            {/* Vertical Gradient List */}
            <ul className="relative pl-8 space-y-3">
              {/* Vertical gradient line */}
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "80% reduction in manual marking and drafting errors",
                "30% faster project estimation and validation cycles",
                "Seamless ERP/PLM integration for real-time data flow",
                "15% lower operational costs via AI workflow automation",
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
              ERP AI Agent
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Revolutionized Order Management for a{" "}
              <span className="text-primary">Leading Manufacturer with AI</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We created an <strong>ERP AI Agent</strong> to manage customer
              orders, inventory, and order tracking — improving order accuracy
              and response times while enhancing overall operational efficiency.
              The system intelligently connects with existing ERP modules to
              automate order placement, inventory checks, and vendor updates in
              real time.
            </p>

            {/* Professional Gradient List */}
            <ul className="relative pl-8 space-y-3">
              {/* Vertical gradient line */}
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Automated order placement and real-time tracking",
                "95% order accuracy with reduced response times",
                "Seamless ERP integration for inventory and pricing updates",
                "10+ hours saved weekly for sales and support teams",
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
              src="/manufacture/manufacture2.jpeg"
              alt="ERP AI Order Management System Interface"
              className="w-full h-full object-cover"
            />
            {/* Light overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating chat overlay example (optional, for realism) */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Agent</div>
              <p className="text-muted-foreground">
                "Let me confirm — 50 units of electric motors are available.
                Estimated delivery in 3 days. Proceed with the order?"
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

export default ManufacturingUseCases;
