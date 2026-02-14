import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const AiChatbotUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured AI Chatbot Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Real AI Chatbots,{" "}
            <span className="text-primary">Real Business Outcomes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From first contact to post-sale support, our AI chatbots handle the
            entire customer journey — capturing leads, booking, answering
            questions, and triggering automations across your stack.
          </p>
        </div>

        {/* Case Study 1 – Website Lead & Sales Bot */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/usecase1.jpg"
              alt="AI Sales & Lead Qualification Chatbot"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/15 to-black/30" />

            {/* Floating Chat Bubble */}
            <div className="absolute bottom-6 left-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">AI Sales Bot</div>
              <p className="text-muted-foreground">
                “I see you’re interested in our premium plan. May I ask a couple
                of quick questions so I can recommend the best package?”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  Visitor: Sure, go ahead
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Website Lead & Sales Assistant
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Turning Anonymous Visitors into{" "}
              <span className="text-primary">Qualified, Sales-Ready Leads</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-2" />

            <p className="text-lg text-muted-foreground leading-relaxed">
              We deployed a <strong>Sales & Lead Qualification Bot</strong> on a
              high-traffic landing page to engage visitors in real-time, qualify
              them with smart questions, and route hot leads directly to the
              sales team — complete with context and CRM enrichment.
            </p>

            <ul className="relative pl-8 space-y-3 mt-4">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />
              {[
                "3x increase in captured leads vs. static forms",
                "Automatic qualification based on budget, timeline, and intent",
                "Instant notifications to sales reps via email and CRM",
                "Personalized pitch suggestions based on lead profile",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 flex-shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              See Sales Bot in Action <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 – WhatsApp Appointment & Reminder Bot */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              WhatsApp Appointment Bot
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Automating Bookings with a{" "}
              <span className="text-primary">24/7 WhatsApp Concierge</span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-2" />

            <p className="text-lg text-muted-foreground leading-relaxed">
              For a clinic & service business, we created a{" "}
              <strong>WhatsApp Appointment Chatbot</strong> that handles
              inquiries, shows available time slots, books appointments, and
              sends reminders & follow-ups — fully synced with their calendar
              system.
            </p>

            <ul className="relative pl-8 space-y-3 mt-4">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />
              {[
                "Appointments booked directly inside WhatsApp in under 60 seconds",
                "30–50% reduction in missed calls and manual scheduling load",
                "Automated reminders & rebooking flows for no-shows",
                "Integrated with Google Calendar / practice management tools",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 flex-shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Explore WhatsApp Bots <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/whatsapp-ai-appointment.jpg"
              alt="WhatsApp AI Appointment Bot"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />

            {/* WhatsApp-style overlay */}
            <div className="absolute bottom-6 right-6 bg-background/95 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">WhatsApp Bot</div>
              <p className="text-muted-foreground">
                “We have openings tomorrow at 10:00, 11:30, and 15:00. Which
                time works best for you?”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  User: 11:30 is perfect ✅
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study 3 – Support & Internal Helpdesk Bot */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/chatbots/usecase3.jpg"
              alt="AI Support & Internal Helpdesk Chatbot"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />

            {/* Overlay */}
            <div className="absolute bottom-6 left-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[280px] text-left text-sm space-y-2 backdrop-blur-md">
              <div className="font-medium text-primary">Support AI</div>
              <p className="text-muted-foreground">
                “I’ve found 3 relevant articles from the knowledge base and
                created a ticket with all details for your dev team.”
              </p>
              <div className="text-right">
                <span className="text-xs text-primary font-medium">
                  Agent: Great, thanks
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary font-medium uppercase tracking-wide">
              Customer Support & Internal Helpdesk
            </p>
            <h3 className="text-3xl font-bold text-foreground leading-snug">
              Deflecting Tickets with an{" "}
              <span className="text-primary">
                Always-On AI Support Assistant
              </span>
            </h3>

            <div className="h-[2px] w-20 bg-gradient-to-r from-primary/70 to-transparent mb-2" />

            <p className="text-lg text-muted-foreground leading-relaxed">
              We implemented a{" "}
              <strong>Supportbot + Internal Helpdesk Bot</strong> that
              understands FAQs, product docs, policies, and internal runbooks —
              answering repetitive questions instantly and escalating only
              complex issues to human agents with full context.
            </p>

            <ul className="relative pl-8 space-y-3 mt-4">
              <div className="absolute left-3 top-1 bottom-1 w-[2px] bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />
              {[
                "40–60% reduction in repetitive support tickets",
                "Instant answers based on your real knowledge base (RAG)",
                "Automatic ticket creation with structured summaries",
                "Internal version for employees: HR, IT, Operations FAQs",
              ].map((item, i) => (
                <li
                  key={i}
                  className="relative text-muted-foreground text-base leading-relaxed flex items-start gap-3"
                >
                  <span className="mt-[7px] w-2 h-2 flex-shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="rounded-full mt-6 px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Automate Your Support <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiChatbotUseCases;
