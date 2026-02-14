import { CheckCircle } from "lucide-react";

const AppDevOverview = () => {
  const highlights = [
    "Native iOS and Android app development",
    "Cross-platform solutions with React Native & Flutter",
    "Beautiful, intuitive UI/UX design",
    "Robust backend and API integration",
    "App Store and Play Store deployment",
    "Ongoing maintenance and updates",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Optional background gradient or texture */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            Transform Your Ideas into{" "}
            <span className="text-primary">Powerful Mobile Applications</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We specialize in building{" "}
            <strong>high-performance mobile applications</strong> that engage users
            and drive business results. From startups to enterprises, we deliver
            scalable, secure, and beautifully designed apps that stand out in the
            App Store and Play Store.
          </p>
        </div>

        {/* Expanded Overview Text */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            Whether you need a <strong>native iOS app</strong>, an{" "}
            <strong>Android application</strong>, or a{" "}
            <strong>cross-platform solution</strong>, our experienced team
            delivers apps that combine stunning design with rock-solid
            performance. We handle everything from architecture and development
            to testing and deployment.
          </p>
          <p>
            From <strong>e-commerce platforms</strong> to{" "}
            <strong>social networking apps</strong>, <strong>fintech solutions</strong>,
            and <strong>enterprise tools</strong> — we build mobile applications
            that users love and businesses depend on, with seamless API integration,
            offline functionality, and enterprise-grade security.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 text-left bg-background/60 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary/40 transition-all"
            >
              <div className="flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-primary" />
              </div>
              <p className="text-muted-foreground text-base leading-snug">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our mobile app development services deliver{" "}
          <span className="text-foreground font-medium">
            exceptional user experiences, scalable architecture,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            successful launches
          </span>
          — helping businesses connect with customers and achieve their mobile strategy goals.
        </div>
      </div>
    </section>
  );
};

export default AppDevOverview;
