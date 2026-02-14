import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const RealEstateUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Transforming Real Estate Operations with{" "}
            <span className="text-primary">AI & Automation</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            See how we’ve helped real estate companies streamline property
            management, accelerate lead conversion, and make data-driven
            investment decisions — turning complexity into clarity.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/real-estate3.jpg"
              alt="AI Lead Qualification and Conversion"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              AI Lead Qualification System
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Increasing Conversion Rates with{" "}
              <span className="text-primary">AI-Powered Lead Automation</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We implemented our <strong>RealEstate Smart Bot</strong> for a
              European property agency to handle thousands of online leads.
              Using conversational AI, it qualifies potential buyers, schedules
              property viewings, and syncs directly with their CRM — reducing
              manual response time and maximizing agent efficiency.
            </p>

            {/* Vertical Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "65% faster response time to incoming property inquiries",
                "Automated viewing scheduling across multiple agents",
                "Seamless CRM integration for lead tracking and analytics",
                "27% higher lead-to-sale conversion within 3 months",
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
              AI Property Insights Dashboard
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Empowering Real Estate Investors with{" "}
              <span className="text-primary">Predictive Analytics</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We developed an{" "}
              <strong>AI-driven property insights dashboard</strong> for a real
              estate investment firm. It analyzes market trends, historical
              data, and local demand patterns to forecast price appreciation,
              rental yield, and optimal investment zones.
            </p>

            {/* Professional Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Real-time valuation updates across 500+ properties",
                "Predictive yield and ROI projections with 92% accuracy",
                "Integrated with Google Maps and local MLS databases",
                "Time saved: 15+ hours weekly in manual research and reporting",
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
              src="/assets/real-estate4.jpg"
              alt="AI Real Estate Dashboard"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating chat overlay example */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Assistant</div>
              <p className="text-muted-foreground">
                “Based on current demand trends, this district’s average ROI
                will increase by 12% over the next 6 months.”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  Investor: Show comparable properties
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealEstateUseCases;
