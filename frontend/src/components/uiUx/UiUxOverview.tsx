import { CheckCircle } from "lucide-react";

const UiUxOverview = () => {
  const highlights = [
    "User-centered design that elevates conversion & engagement",
    "Pixel-perfect interfaces crafted for clarity and emotion",
    "Design systems that scale across products and platforms",
    "Interactive prototypes for rapid testing and iteration",
    "Data-informed decision-making rooted in analytics and research",
    "Consistent brand identity across all digital touchpoints",
  ];

  return (
    <section className="relative py-24 px-6 md:px-12 overflow-hidden bg-gradient-to-b from-background via-muted/5 to-background">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center space-y-12">
        {/* Heading */}
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            We Design Digital Experiences That
            <span className="text-primary"> Captivate & Convert</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Every interface we design blends{" "}
            <strong>creativity, usability,</strong> and
            <strong> strategic thinking</strong>. Whether you’re building a
            mobile app, SaaS dashboard, e-commerce store, or enterprise platform
            — our UI/UX approach ensures your users feel confident, engaged, and
            delighted.
          </p>
        </div>

        {/* Expanded Overview */}
        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-5 leading-relaxed">
          <p>
            Our design philosophy revolves around crafting seamless digital
            journeys. We analyze user intent, remove friction, and build
            interfaces that guide users naturally toward their goals — whether
            that’s conversion, booking, or interaction.
          </p>

          <p>
            From brand identity to interactive prototypes, we blend aesthetics
            with functionality, ensuring every screen creates clarity, emotion,
            and consistency. With a data-driven mindset, we validate designs
            through user testing and refine until every pixel contributes to a
            premium experience.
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

        {/* Closing Summary */}
        <div className="pt-10 max-w-3xl mx-auto text-center text-muted-foreground text-lg">
          Our UI/UX design methodology blends
          <span className="text-foreground font-medium">
            {" "}
            storytelling, usability,
          </span>{" "}
          and{" "}
          <span className="text-foreground font-medium">
            conversion psychology
          </span>{" "}
          — ensuring your product not only looks incredible but performs
          exceptionally.
        </div>
      </div>
    </section>
  );
};

export default UiUxOverview;
