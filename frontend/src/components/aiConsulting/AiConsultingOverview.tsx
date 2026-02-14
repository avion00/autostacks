import React from "react";
import { Target, TrendingUp, Users, Zap } from "lucide-react";

const AiConsultingOverview = () => (
  <section className="py-20 px-6 md:px-12 bg-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          End-to-End AI Consulting Services
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          From strategy to execution, we partner with you at every stage of your AI transformation journey
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Target className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">AI Strategy Development</h3>
          <p className="text-muted-foreground">
            Define clear AI objectives aligned with business goals and competitive positioning
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <TrendingUp className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Use Case Identification</h3>
          <p className="text-muted-foreground">
            Discover high-impact opportunities where AI can drive the most value for your organization
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Users className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Team Enablement</h3>
          <p className="text-muted-foreground">
            Build internal AI capabilities through training, workshops, and knowledge transfer
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Zap className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Implementation Roadmap</h3>
          <p className="text-muted-foreground">
            Create actionable plans with clear milestones, resource requirements, and success metrics
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AiConsultingOverview;
