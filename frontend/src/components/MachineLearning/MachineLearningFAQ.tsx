import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Brain,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Bot,
  LineChart,
  Wrench,
  Code,
  Cloud,
  Network,
  Settings,
  Activity,
} from "lucide-react";

const faqs = [
  {
    icon: Brain,
    question: "What types of machine learning models does Autostacks build?",
    answer:
      "We build all major ML architectures including supervised models, unsupervised models, deep learning (CNNs, LSTMs, Transformers), reinforcement learning agents, time-series forecasting models, recommendation engines, NLP models, and computer vision systems.",
  },
  {
    icon: Database,
    question:
      "Do you work with our existing data or help prepare new datasets?",
    answer:
      "Both. We can clean, preprocess, label, and structure your existing data — or help you build brand-new pipelines using ETL, data warehousing, and automated feature engineering. Our team handles the full data lifecycle.",
  },
  {
    icon: LineChart,
    question: "How long does it take to develop a custom ML model?",
    answer:
      "Model development typically takes 3–8 weeks depending on complexity, available data, and use case. Large enterprise models or multi-stage ML systems may require 8–12 weeks. We often deliver working prototypes within the first 10–14 days.",
  },
  {
    icon: Cpu,
    question: "Can ML models run in real time with low latency?",
    answer:
      "Yes. We optimize models for production using quantization, distillation, caching, GPU acceleration, or edge deployment. Our inference systems can deliver predictions in under 50ms for mission-critical use cases.",
  },
  {
    icon: ShieldCheck,
    question: "How secure and compliant are your ML deployments?",
    answer:
      "We follow strict security and compliance standards including SOC 2, ISO 27001, GDPR, HIPAA (for healthcare), and role-based access control. All data is encrypted at rest and in transit with detailed audit logging.",
  },
  {
    icon: Layers,
    question: "How do you evaluate and measure model accuracy?",
    answer:
      "We track accuracy, F1, recall, ROC-AUC, precision, drift, and business KPIs. Models are continuously monitored and retrained using automated pipelines to ensure stable, reliable performance over time.",
  },
  {
    icon: Cloud,
    question: "Where are ML models deployed — cloud or on-premise?",
    answer:
      "We support AWS, GCP, Azure, DigitalOcean, on-prem servers, Kubernetes clusters, Dockerized microservices, and hybrid deployments. You choose the environment — we deploy and manage models accordingly.",
  },
  {
    icon: Bot,
    question: "Do you combine ML with Generative AI or LLMs?",
    answer:
      "Yes. We build hybrid ML + LLM systems using embeddings, RAG pipelines, classification models, conversational agents, and generative predictors. This gives you both reasoning and accuracy in one system.",
  },
  {
    icon: Wrench,
    question: "Do you offer MLOps and long-term model maintenance?",
    answer:
      "Absolutely. Our MLOps services include automated retraining, monitoring, drift analysis, CI/CD pipelines, cloud scaling, logging, model versioning, and 24/7 performance monitoring.",
  },
  {
    icon: Code,
    question: "Can you integrate ML models with existing apps or CRMs?",
    answer:
      "Yes. We expose all ML models as secure APIs or microservices, allowing seamless integration with CRM systems, ERPs, mobile apps, dashboards, ecommerce stores, or internal tools.",
  },
  {
    icon: Activity,
    question: "What if my data is messy or not enough for training?",
    answer:
      "We use data augmentation, synthetic data generation, transfer learning, or smaller optimization models when data is limited. Even with small datasets, we can often achieve strong predictive performance.",
  },
  {
    icon: Settings,
    question: "How scalable are the machine learning systems you build?",
    answer:
      "Highly scalable. We use distributed processing, GPU clusters, autoscaling inference servers, and caching layers. Our systems are designed for millions of predictions per hour without breaking.",
  },
];

const MachineLearningFAQ = () => {
  return (
    <section
      id="faq"
      className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-background via-muted/20 to-background overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-white/5 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto space-y-14">
        {/* Header */}
        <div className="text-center space-y-4">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Frequently Asked Questions
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Machine Learning Development FAQs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about ML projects, infrastructure,
            deployment, and long-term results.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map(({ question, answer, icon: Icon }, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="group bg-card/80 backdrop-blur-sm border border-border/70 rounded-xl shadow-sm px-6 py-2 hover:border-primary/40 transition-all"
            >
              <AccordionTrigger className="flex items-center justify-between gap-4 text-left py-4 text-base font-semibold text-foreground hover:no-underline">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 border border-primary/20">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  {question}
                </div>
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground pt-2 pb-4 pl-14 text-base leading-relaxed">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default MachineLearningFAQ;
