import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const AppDevUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Featured Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Apps We've Built That{" "}
            <span className="text-primary">Drive Real Results</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our mobile app success stories — from e-commerce platforms
            to fintech solutions, we build apps that users love and businesses
            depend on for growth.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/unarranged/mobileapp-ai.jpg"
              alt="E-Commerce Mobile App"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              E-Commerce Platform
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Building a Scalable Shopping App with{" "}
              <span className="text-primary">Native Performance</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We developed a <strong>full-featured e-commerce mobile app</strong> for
              a retail brand, delivering seamless shopping experiences on iOS and Android.
              The app features smart search, personalized recommendations, secure payments,
              and real-time order tracking — driving a 3x increase in mobile sales.
            </p>

            {/* Vertical Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "300% increase in mobile conversions",
                "4.8-star rating with 50K+ downloads in 6 months",
                "Integrated payment gateways and inventory management",
                "Push notifications drove 40% repeat purchases",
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
              View Case Study <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Fintech Solution
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Revolutionizing Personal Finance with{" "}
              <span className="text-primary">AI-Powered Insights</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We built a <strong>personal finance management app</strong> that
              helps users track expenses, create budgets, and achieve savings goals.
              With AI-powered spending insights, automated categorization, and
              beautiful data visualization, the app makes money management simple
              and engaging.
            </p>

            {/* Professional Gradient List */}
            <ul className="relative pl-8 space-y-3">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "200K+ active users within first year",
                "AI-powered expense categorization with 95% accuracy",
                "Bank-level security with biometric authentication",
                "Featured in App Store's 'App of the Day'",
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
              View Case Study <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/unarranged/mobile-app-map.jpg"
              alt="Finance App Dashboard"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating notification overlay example */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">Smart Insight</div>
              <p className="text-muted-foreground">
                "You're spending 30% more on development this month. Consider setting
                a $200 budget to stay on track with your development goal."
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  View Details →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDevUseCases;
