import { CheckCircle } from "lucide-react";

const ML_OVERVIEW = [
  "Predictive analytics for forecasting and risk modeling",
  "Recommendation engines for e-commerce and personalization",
  "ML pipelines for classification, clustering, and regression",
  "Behavioral modeling & user segmentation",
  "Demand forecasting and inventory optimization",
  "Automated anomaly detection & outlier analysis",
];

const MachineLearningOverview = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/10 to-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto text-center space-y-14">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Turn Your Data Into{" "}
            <span className="text-primary">Predictive Intelligence</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
            We help businesses leverage machine learning to automate decisions,
            reduce operational cost, and uncover hidden insights. Our ML systems
            are built for real-world performance — scalable, accurate, and
            deeply integrated into your business processes.
          </p>
        </div>

        <div className="max-w-4xl mx-auto text-muted-foreground text-lg space-y-6">
          <p>
            Whether you're forecasting demand, predicting customer behavior, or
            identifying patterns in large datasets, our ML development workflow
            ensures high-accuracy models with real business impact.
          </p>

          <p>
            Using cutting-edge algorithms, MLOps, and responsible AI principles,
            we build ML systems that continuously improve over time and adapt to
            the evolving real-world environment.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          {ML_OVERVIEW.map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-background/60 p-6 border border-border rounded-2xl backdrop-blur-sm hover:border-primary/40 transition-all"
            >
              <CheckCircle className="w-6 h-6 text-primary mt-1" />
              <p className="text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>

        <div className="text-lg text-muted-foreground max-w-3xl mx-auto pt-10">
          Our ML ecosystem accelerates{" "}
          <span className="font-medium text-foreground">decision-making</span>,
          improves{" "}
          <span className="font-medium text-foreground">
            operational efficiency
          </span>
          , and unlocks{" "}
          <span className="font-medium text-foreground">
            scalable automation
          </span>
          across industries.
        </div>
      </div>
    </section>
  );
};

export default MachineLearningOverview;
