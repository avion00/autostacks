import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const UiUxUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Featured UI/UX Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Designing Intuitive & High-Performing
            <span className="text-primary"> Digital Experiences</span>
          </h2>

          <p className="text-lg text-muted-foreground">
            Explore how our UI/UX expertise transformed digital products across
            SaaS platforms, mobile apps, and enterprise dashboards — helping
            brands scale with clarity, speed, and user delight.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ui-ux/saas-dashboard.png"
              alt="SaaS Dashboard UI Design"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              SaaS PLATFORM DESIGN
            </p>

            <h3 className="text-3xl font-bold text-foreground leading-snug">
              A Modern, Insight-Driven Dashboard for a
              <span className="text-primary"> Product Analytics SaaS</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent" />

            <p className="text-lg text-muted-foreground leading-relaxed">
              We redesigned a product analytics SaaS dashboard, focusing on
              clarity, visual hierarchy, and usability. Advanced chart systems,
              clean layouts, and intuitive navigation helped reduce onboarding
              time and improve decision-making for customers.
            </p>

            {/* Highlights */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Reduced onboarding and training time by 40%",
                "Improved data readability with optimized information hierarchy",
                "Created scalable design system for future feature expansions",
                "Increased user engagement through interactive insights",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 rounded-full bg-primary"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground"
            >
              View Full Case Study <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              MOBILE APP UI/UX
            </p>

            <h3 className="text-3xl font-bold text-foreground leading-snug">
              A Seamless and Engaging User Experience for a
              <span className="text-primary"> Fitness Mobile App</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent" />

            <p className="text-lg text-muted-foreground leading-relaxed">
              We designed a mobile app experience focused on habit-building,
              visual motivation, and simplified daily actions. Dynamic screens,
              interactive animations, and refined UX flows helped boost
              long-term user retention significantly.
            </p>

            {/* Highlights */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Boosted retention and daily active usage by 25%",
                "Created modular UI kit for rapid testing & updates",
                "Improved user satisfaction with gamified micro-interactions",
                "Optimized onboarding flow for faster time-to-value",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 rounded-full bg-primary"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground"
            >
              Explore Mobile Case Study{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ui-ux/mobile-ui-ux.png"
              alt="Mobile UI/UX Design"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating UI mockup overlay */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[260px] text-center text-sm backdrop-blur-md">
              <p className="font-medium text-primary">UI Mockup Preview</p>
              <p className="text-muted-foreground mt-1">
                Sample screen showing card-based workout plan layout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UiUxUseCases;
