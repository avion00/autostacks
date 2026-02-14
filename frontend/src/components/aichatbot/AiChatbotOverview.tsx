import { CheckCircle2, Sparkles, MessageSquare, Globe2 } from "lucide-react";

const FEATURES = [
  "Instant lead qualification & booking automation",
  "Human-like multilingual conversations (40+ languages)",
  "WhatsApp, Instagram, Web Chat, Facebook & Email support",
  "AI-powered sales follow-ups & smart reminders",
  "Automated support with knowledge-base understanding",
  "CRM syncing, pipeline updates & contact enrichment",
  "Voice-enabled chat experience via AI voice agents",
  "Sentiment analysis & intent detection in real-time",
  "Fully customizable workflows for every industry",
];

const AiChatbotOverview = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Glowing decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center space-y-14">
        {/* Heading Section */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            AI Chatbots That Boost{" "}
            <span className="text-primary">Sales, Support & Engagement</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Autostacks builds <strong>enterprise-grade AI chatbots</strong> that
            automate lead generation, customer support, onboarding, appointment
            booking, internal workflows, and multi-channel communication. Our
            bots deliver <strong>instant, accurate, context-aware</strong>{" "}
            answers 24/7 — without the limitations of scripted chatbots.
          </p>
        </div>

        {/* Expanded Overview Description */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-6 leading-relaxed">
          <p>
            Powered by advanced LLMs, retrieval-augmented generation (RAG), and
            multi-agent architectures, our chatbots understand your business,
            learn from your data, and interact with users just like your best
            sales or support rep — handling queries, capturing leads, updating
            CRMs, and triggering powerful automations.
          </p>
          <p>
            Whether you need a <strong>Salesbot</strong> that closes deals, a{" "}
            <strong>Supportbot</strong> that cuts ticket load, a{" "}
            <strong>WhatsApp Appointment Bot</strong>, or a{" "}
            <strong>Custom AI Agent</strong> connected to your systems —
            Autostacks gives you fully tailored conversational AI built for
            conversion, accuracy, and engagement.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          {FEATURES.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 text-left bg-background/60 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/40 hover:shadow-lg transition-all"
            >
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <p className="text-muted-foreground text-base leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our AI chatbots enable{" "}
          <span className="text-foreground font-medium">instant responses</span>
          ,{" "}
          <span className="text-foreground font-medium">
            higher conversions
          </span>
          , and{" "}
          <span className="text-foreground font-medium">
            seamless automation
          </span>{" "}
          — giving your business a scalable, intelligent communication engine
          that works around the clock.
        </div>
      </div>
    </section>
  );
};

export default AiChatbotOverview;
