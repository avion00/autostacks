import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Cpu,
  Bot,
  ShieldCheck,
  Workflow,
  Settings,
  Layers,
  Database,
  Scale,
} from "lucide-react";

const AppDevFAQ = () => {
  const faqs = [
    {
      icon: Cpu,
      question: "How long does it take to develop a mobile app?",
      answer:
        "Timeline varies based on complexity. A simple MVP can take 2-3 months, while feature-rich apps require 4-6 months. We provide detailed project timelines after requirements gathering, with milestones for design, development, testing, and deployment phases.",
    },
    {
      icon: Layers,
      question: "Should I build native or cross-platform apps?",
      answer:
        "Native apps (Swift for iOS, Kotlin for Android) offer best performance and access to latest features. Cross-platform (React Native, Flutter) is cost-effective with 70-80% code sharing. We recommend based on your budget, timeline, and feature requirements.",
    },
    {
      icon: Workflow,
      question: "What's the mobile app development process?",
      answer:
        "We follow a structured approach: Requirements Analysis → UI/UX Design → Architecture Planning → Development → Testing → Deployment → Maintenance. You'll receive regular updates, demos, and opportunities for feedback at each milestone.",
    },
    {
      icon: Database,
      question: "How do you handle app security and data protection?",
      answer:
        "We implement industry best practices: encrypted data storage, secure API communications, OAuth authentication, biometric login, and regular security audits. All apps comply with GDPR, CCPA, and relevant data protection regulations.",
    },
    {
      icon: Bot,
      question: "Do you provide ongoing maintenance and updates?",
      answer:
        "Yes. We offer comprehensive maintenance packages including bug fixes, OS compatibility updates, feature enhancements, performance monitoring, and support for new device releases. Most clients opt for quarterly update cycles.",
    },
    {
      icon: Scale,
      question: "Can you integrate with existing systems and APIs?",
      answer:
        "Absolutely. We specialize in integrating mobile apps with payment gateways, CRM systems, databases, third-party APIs, and legacy systems. We design robust API architectures that ensure seamless data flow and synchronization.",
    },
    {
      icon: ShieldCheck,
      question: "What happens after the app is launched?",
      answer:
        "Post-launch, we monitor app performance, user analytics, crash reports, and reviews. We provide immediate bug fixes during the warranty period and offer ongoing support plans for continuous improvement based on user feedback and business needs.",
    },
    {
      icon: Settings,
      question: "How much does mobile app development cost?",
      answer:
        "Costs range from $15K for simple apps to $100K+ for complex enterprise solutions. Factors include platform (iOS/Android/both), features, design complexity, backend requirements, and integrations. We provide detailed estimates after understanding your specific needs.",
    },
  ];

  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Subtle backdrop grid */}
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            Mobile App Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about building successful mobile apps —
            from planning and development to launch and beyond.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl px-6 py-2 shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-md"
            >
              <AccordionTrigger className="flex items-center justify-between gap-4 text-left py-3 text-base font-semibold text-foreground hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span>{question}</span>
                </div>
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground pt-2 pb-4 pl-12 text-base leading-relaxed">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default AppDevFAQ;
