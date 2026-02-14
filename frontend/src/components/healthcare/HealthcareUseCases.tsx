import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const HealthcareUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured Healthcare Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Elevating Healthcare Delivery with{" "}
            <span className="text-primary">AI, Designed for Better Care</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover how we implement AI across hospitals, clinics, and digital
            health platforms — automating workflows, improving patient outcomes,
            and empowering clinicians with real-time intelligence.
          </p>
        </div>

        {/* Case Study 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/heathcare1.jpg"
              alt="AI-powered clinical documentation automation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Clinical Documentation & Coding Automation
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Reducing Documentation Burden with{" "}
              <span className="text-primary">
                AI-Assisted Clinical Summaries & Coding
              </span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We deployed an{" "}
              <strong>AI Clinical Documentation Assistant</strong> for a
              multi-specialty hospital network, automatically summarizing
              physician notes, structuring encounter details, and suggesting
              billing codes. The system reduces manual data entry, improves
              coding accuracy, and frees clinicians to focus more on patients
              instead of paperwork.
            </p>

            {/* Vertical Gradient List */}
            <ul className="relative pl-8 space-y-3">
              {/* Vertical gradient line */}
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "35–50% reduction in clinician documentation time per encounter",
                "Up to 20% improvement in coding accuracy and compliance",
                "Structured summaries ready for EMR/EHR with minimal edits",
                "Reduced burnout by offloading repetitive note-writing tasks",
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
              Request a Healthcare Demo{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Patient Access & Triage AI Agent
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Streamlining Patient Journeys with a{" "}
              <span className="text-primary">
                Virtual Front-Desk & Triage Assistant
              </span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-4"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We built an <strong>AI Patient Access Agent</strong> for a
              fast-growing clinic group to handle appointment requests, symptom
              -based triage, FAQs, and intake forms. The agent integrates with
              their scheduling and EHR systems to route patients to the right
              provider, reduce phone backlogs, and provide timely updates across
              channels.
            </p>

            {/* Professional Gradient List */}
            <ul className="relative pl-8 space-y-3">
              {/* Vertical gradient line */}
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full"></div>

              {[
                "Automated intake, appointment booking, and basic triage 24/7",
                "Significant reduction in call volume and waiting times",
                "Patients routed to appropriate specialty faster and more consistently",
                "Improved satisfaction scores with proactive notifications and reminders",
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
              Explore Patient AI Solutions{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/healthcare2.jpg"
              alt="AI patient access and triage assistant interface"
              className="w-full h-full object-cover"
            />
            {/* Light overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>

            {/* Floating chat overlay example */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Care Assistant</div>
              <p className="text-muted-foreground">
                “Based on your symptoms, I recommend booking with our cardiology
                team. The earliest slot is tomorrow at 10:30 AM. Shall I confirm
                this appointment for you?”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  Patient: Yes, confirm
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthcareUseCases;
