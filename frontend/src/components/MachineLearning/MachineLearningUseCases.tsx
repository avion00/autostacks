import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const MachineLearningUseCases = () => {
  return (
    <section className="relative py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold uppercase tracking-wide">
            Our Featured ML Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            Solving Complex Business Challenges with{" "}
            <span className="text-primary">Applied Machine Learning</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore how we use ML to power predictions, automate
            decision-making, and unlock intelligence across industries — from
            finance to e-commerce, healthcare, logistics, SaaS, and real estate.
          </p>
        </div>

        {/* Case Study 1 - Predictive Analytics for Demand Forecasting */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/boost-business.jpg"
              alt="Demand Forecasting ML System"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/15 to-black/30"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-sm text-primary uppercase tracking-wide">
              Predictive Analytics & Forecasting
            </p>

            <h3 className="text-3xl font-bold leading-snug text-foreground">
              Boosting Business Efficiency with{" "}
              <span className="text-primary">
                High-Accuracy Demand Prediction
              </span>
            </h3>

            <div className="w-24 h-[2px] bg-gradient-to-r from-primary/70 to-transparent"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We built a <strong>multi-model forecasting engine</strong> for a
              retail client to predict product demand across 150+ SKUs and 30
              geographic regions. Our ML models combine seasonality, trends,
              marketing spend, and external data to ensure accurate forecasts
              and optimized inventory.
            </p>

            <ul className="relative pl-8 space-y-3">
              <div className="absolute top-1 bottom-1 left-3 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent rounded-full"></div>

              {[
                "92% forecast accuracy across seasonal categories",
                "35% reduction in excessive inventory holding costs",
                "19% improvement in stock availability during peak months",
                "Automated weekly forecasting pipeline with MLOps",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-[7px] w-2 h-2 bg-primary rounded-full"></span>
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="mt-6 rounded-full px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground"
            >
              See Forecasting Demo <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Case Study 2 - Recommendation Engine */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 order-2 lg:order-1">
            <p className="text-sm text-primary uppercase tracking-wide">
              Recommendation Engine
            </p>

            <h3 className="text-3xl font-bold leading-snug text-foreground">
              Increasing Sales with a{" "}
              <span className="text-primary">
                Personalized ML Recommendation Engine
              </span>
            </h3>

            <div className="w-24 h-[2px] bg-gradient-to-r from-primary/70 to-transparent"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We designed a dynamic recommendation system for an e-commerce
              client using{" "}
              <strong>
                collaborative filtering + deep learning embeddings
              </strong>
              . It generates real-time product suggestions based on behavior,
              preferences, and similarity scores.
            </p>

            <ul className="relative pl-8 space-y-3">
              <div className="absolute top-1 bottom-1 left-3 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent rounded-full"></div>

              {[
                "27% increase in average order value (AOV)",
                "42% boost in add-to-cart conversions",
                "Dynamic cross-sell & upsell recommendations",
                "End-to-end pipeline with API-based inference",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-[7px] w-2 h-2 bg-primary rounded-full"></span>
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="mt-6 rounded-full px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground"
            >
              View Recommendation Engine{" "}
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Image on Right */}
          <div className="relative order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/sales-growth.jpg"
              alt="ML Recommendation Engine"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />

            {/* Overlay Bubble */}
            <div className="absolute bottom-6 right-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[260px] text-sm backdrop-blur-md">
              <p className="font-medium text-primary">AI Suggestion</p>
              <p className="text-muted-foreground">
                "Customers similar to you also purchased these 4 items. Here’s
                what we recommend next."
              </p>
            </div>
          </div>
        </div>

        {/* Case Study 3 – Fraud Detection & Risk Modeling */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/60">
            <img
              src="/assets/ai/fraud-detection.jpg"
              alt="ML Fraud Detection System"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/25" />

            {/* Overlay */}
            <div className="absolute bottom-6 left-6 bg-background/90 border border-border rounded-xl shadow-xl p-4 w-[260px] text-sm backdrop-blur-md">
              <p className="font-medium text-primary">Risk Alert (AI)</p>
              <p className="text-muted-foreground">
                “This transaction has a 94% probability of being fraudulent
                based on anomaly scoring and user behavior patterns.”
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-6">
            <p className="text-sm text-primary uppercase tracking-wide">
              Fraud Detection & Risk Analysis
            </p>

            <h3 className="text-3xl font-bold leading-snug text-foreground">
              Protecting Businesses with{" "}
              <span className="text-primary">AI-Powered Risk Systems</span>
            </h3>

            <div className="w-24 h-[2px] bg-gradient-to-r from-primary/70 to-transparent"></div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              We built an ML-driven <strong>fraud detection engine</strong>{" "}
              using anomaly detection, probability scoring, and behavioral
              modeling for a fintech client. The system identifies suspicious
              transactions in real time and reduces financial risk
              significantly.
            </p>

            <ul className="relative pl-8 space-y-3">
              <div className="absolute top-1 bottom-1 left-3 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent rounded-full"></div>

              {[
                "94% detection accuracy with near-zero false positives",
                "Real-time anomaly scoring pipeline",
                "Automated case creation for flagged transactions",
                "Integrations with banking & fintech APIs",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-[7px] w-2 h-2 bg-primary rounded-full"></span>
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="mt-6 rounded-full px-6 py-5 text-base hover:bg-primary hover:text-primary-foreground"
            >
              Learn About Risk AI <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MachineLearningUseCases;
