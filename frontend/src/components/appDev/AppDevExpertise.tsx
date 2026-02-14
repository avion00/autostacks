import {
  Smartphone,
  Layers,
  Zap,
  Lock,
  Cloud,
  Bell,
  ShoppingCart,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  Rocket,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Native iOS Development",
    desc: "Build high-performance iOS apps with Swift and SwiftUI, leveraging the latest Apple frameworks and design guidelines for pixel-perfect experiences.",
    icon: Smartphone,
  },
  {
    title: "Native Android Development",
    desc: "Create powerful Android applications using Kotlin and Jetpack Compose, optimized for diverse devices and Android versions.",
    icon: Layers,
  },
  {
    title: "Cross-Platform Solutions",
    desc: "Develop once, deploy everywhere with React Native or Flutter — delivering native-like performance with shared codebase efficiency.",
    icon: Zap,
  },
  {
    title: "UI/UX Design Integration",
    desc: "Transform Figma designs into stunning, responsive interfaces with smooth animations, intuitive navigation, and delightful micro-interactions.",
    icon: Settings,
  },
  {
    title: "Backend & API Development",
    desc: "Build robust RESTful or GraphQL APIs with Node.js, Python, or Firebase to power your app with scalable, secure backends.",
    icon: Cloud,
  },
  {
    title: "Push Notifications",
    desc: "Implement Firebase Cloud Messaging and Apple Push Notifications to engage users with timely, personalized messages.",
    icon: Bell,
  },
  {
    title: "E-Commerce Integration",
    desc: "Integrate payment gateways (Stripe, PayPal), shopping carts, order management, and inventory systems for seamless commerce experiences.",
    icon: ShoppingCart,
  },
  {
    title: "User Authentication",
    desc: "Secure user login with OAuth, biometric authentication, social login, and multi-factor authentication for enterprise-grade security.",
    icon: Lock,
  },
  {
    title: "Social Features",
    desc: "Build engaging social experiences with real-time chat, feeds, profiles, comments, and sharing functionality.",
    icon: Users,
  },
  {
    title: "Payment Processing",
    desc: "Integrate secure payment solutions with PCI compliance, subscription management, and transaction tracking.",
    icon: CreditCard,
  },
  {
    title: "Analytics & Tracking",
    desc: "Implement Firebase Analytics, Mixpanel, or custom analytics to track user behavior, conversions, and app performance.",
    icon: BarChart3,
  },
  {
    title: "App Store Deployment",
    desc: "Handle the entire submission process for App Store and Play Store, including compliance, assets, and launch optimization.",
    icon: Rocket,
  },
];

const AppDevExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-5">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Comprehensive <span className="text-primary">App Development</span>{" "}
            Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From native iOS and Android to cross-platform solutions — we deliver
            <strong> full-stack mobile development</strong> with beautiful design,
            robust architecture, and seamless deployment.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-border/70 bg-card/80 backdrop-blur-sm p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Icon + Title */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold leading-snug">{title}</h3>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Small closing note */}
        <div className="text-center text-sm text-muted-foreground pt-6">
          From MVP to enterprise-grade applications, we handle the complete
          development lifecycle with expertise in modern mobile technologies.
        </div>
      </div>
    </section>
  );
};

export default AppDevExpertise;
