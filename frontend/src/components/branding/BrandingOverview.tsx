import React from "react";
import { Palette, Sparkles, Target, TrendingUp } from "lucide-react";

const BrandingOverview = () => (
  <section className="py-20 px-6 md:px-12 bg-background">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Complete Branding Solutions
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          We create cohesive brand identities that capture your essence and resonate
          with your target audience across all touchpoints.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Palette className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Visual Identity</h3>
          <p className="text-muted-foreground">
            Logo design, color palettes, typography, and visual guidelines that define your brand
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Sparkles className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Brand Strategy</h3>
          <p className="text-muted-foreground">
            Market positioning, messaging frameworks, and brand voice that differentiate you
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <Target className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Brand Guidelines</h3>
          <p className="text-muted-foreground">
            Comprehensive brand books ensuring consistency across all marketing materials
          </p>
        </div>

        <div className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all">
          <TrendingUp className="w-12 h-12 mb-4 text-primary" />
          <h3 className="text-xl font-semibold mb-3">Brand Evolution</h3>
          <p className="text-muted-foreground">
            Rebranding and brand refresh services to keep your identity modern and relevant
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default BrandingOverview;
