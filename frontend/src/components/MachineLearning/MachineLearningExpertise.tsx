import {
  Brain,
  BarChart3,
  LineChart,
  Cpu,
  Layers,
  Microscope,
  Bot,
  Network,
  Boxes,
  History,
  Database,
  ChartSpline,
  Globe2,
  ShieldCheck,
  FileSearch,
  GitBranch,
  Workflow,
  Atom,
} from "lucide-react";

const CAPABILITIES = [
  {
    title: "Custom Machine Learning Model Development",
    desc: "Designing and training tailored ML models for prediction, classification, clustering, and optimization built around your data.",
    icon: Brain,
  },
  {
    title: "Predictive Analytics & Forecasting",
    desc: "Time-series forecasting for demand, revenue, churn, pricing, supply chain, and financial risk using advanced ML algorithms.",
    icon: BarChart3,
  },
  {
    title: "Deep Learning & Neural Networks",
    desc: "Design and deploy CNNs, RNNs, LSTMs, Transformers, and attention-based models for complex, high-dimensional tasks.",
    icon: Layers,
  },
  {
    title: "NLP & Text Intelligence",
    desc: "Entity extraction, summarization, classification, sentiment analysis, document parsing, and domain fine-tuned transformers.",
    icon: FileSearch,
  },
  {
    title: "Computer Vision Models",
    desc: "Object detection, OCR, segmentation, defect detection, face recognition, and image classification for real-world environments.",
    icon: Microscope,
  },
  {
    title: "Recommendation Engines",
    desc: "Collaborative filtering, content-based, hybrid models, embeddings, and personalization systems for ecommerce & content apps.",
    icon: Boxes,
  },
  {
    title: "Fraud Detection & Risk Modeling",
    desc: "Anomaly detection, probability scoring, graph-based fraud models, and audit trail automation for finance & fintech.",
    icon: ShieldCheck,
  },
  {
    title: "Speech & Voice ML",
    desc: "Speech-to-text, voice classification, real-time transcription, intent recognition, and voice biometrics.",
    icon: Globe2,
  },
  {
    title: "Reinforcement Learning Agents",
    desc: "RL agents for optimization, automated decision-making, robotics workflows, and dynamic environment interaction.",
    icon: Atom,
  },
  {
    title: "Feature Engineering & Data Pipelines",
    desc: "Building scalable pipelines, automated feature generation, and engineered datasets for better model performance.",
    icon: Workflow,
  },
  {
    title: "MLOps & Model Deployment",
    desc: "CI/CD for ML, automated retraining, versioned models, scalable inference servers, and performance monitoring.",
    icon: GitBranch,
  },
  {
    title: "ML API & Microservice Development",
    desc: "Production-ready ML endpoints using Python, FastAPI, Docker, Kubernetes, and GPU/CPU-optimized models.",
    icon: Network,
  },
  {
    title: "Model Monitoring & Drift Detection",
    desc: "Tracking data drift, performance decay, bias, anomalies, and automated retraining triggers.",
    icon: History,
  },
  {
    title: "Real-Time ML Inference",
    desc: "Low-latency prediction systems for fraud detection, risk scoring, chatbots, recommendation feeds, and IoT.",
    icon: Cpu,
  },
  {
    title: "Clustering & Segmentation",
    desc: "Unsupervised learning to identify user groups, behavioral patterns, audience segments, and product clusters.",
    icon: LineChart,
  },
  {
    title: "Large-Scale Data Engineering",
    desc: "Building ETL pipelines, warehouses, and lakehouses with Spark, Databricks, Kafka, BigQuery, Redshift & Snowflake.",
    icon: Database,
  },
  {
    title: "Optimization & Decision Intelligence",
    desc: "ML-powered decision-making engines for logistics, routing, pricing, credit, and automated resource allocation.",
    icon: ChartSpline,
  },
  {
    title: "Hybrid ML + LLM Solutions",
    desc: "Combining Machine Learning with Generative AI and RAG to build intelligent, context-aware, self-improving systems.",
    icon: Bot,
  },
];

const MachineLearningExpertise = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-muted/30 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-wide">
            Our Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Full-Stack Machine Learning{" "}
            <span className="text-primary">Engineering</span> Expertise
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From predictive modeling and deep learning to MLOps and enterprise
            deployment — Autostacks delivers high-accuracy, scalable ML systems
            engineered for performance and real-world impact.
          </p>
        </div>

        {/* Capability Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map(({ title, desc, icon: Icon }, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-card/80 backdrop-blur-sm shadow-sm border border-border/70 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon & Title */}
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
              </div>

              {/* Description */}
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {desc}
              </p>

              {/* Footer Chip */}
              <div className="mt-4">
                <span className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full border border-border bg-background/60 text-muted-foreground">
                  <Cpu className="h-3.5 w-3.5" />
                  Enterprise ML Ready
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Note */}
        <p className="text-center text-sm text-muted-foreground">
          Need specialized ML models? We build custom pipelines tailored to your
          data, industry, and scale.
        </p>
      </div>
    </section>
  );
};

export default MachineLearningExpertise;
