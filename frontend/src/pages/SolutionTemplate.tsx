import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, LucideIcon } from "lucide-react";

interface SolutionTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  heroImage?: string;
  benefits: Array<{
    icon: LucideIcon;
    title: string;
    description: string;
  }>;
  features: string[];
  useCases?: Array<{
    title: string;
    description: string;
  }>;
  stats?: Array<{
    value: string;
    label: string;
  }>;
}

const SolutionTemplate: React.FC<SolutionTemplateProps> = ({
  title,
  subtitle,
  description,
  heroImage = "/assets/solution-default.jpg",
  benefits,
  features,
  useCases,
  stats
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
            <div className="text-sm font-semibold tracking-wide text-primary uppercase mb-4">
              {subtitle}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
            <Button className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-6 md:px-12 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Key Benefits
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Transform your operations with our proven solution
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl border bg-card hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <benefit.icon className="w-12 h-12 mb-4 text-primary" />
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-6 md:px-12 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Features & Capabilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 rounded-lg bg-card border"
                >
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        {useCases && useCases.length > 0 && (
          <section className="py-20 px-6 md:px-12 bg-background">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                  Use Cases
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  See how organizations are using this solution
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {useCases.map((useCase, index) => (
                  <div
                    key={index}
                    className="p-8 rounded-xl border bg-card"
                  >
                    <h3 className="text-2xl font-semibold mb-4">{useCase.title}</h3>
                    <p className="text-muted-foreground">{useCase.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Stats Section */}
        {stats && stats.length > 0 && (
          <section className="py-20 px-6 md:px-12 bg-muted/30">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-8 rounded-xl border bg-card">
                    <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 px-6 md:px-12 bg-background">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how this solution can transform your business
            </p>
            <Button className="px-8 py-6 text-lg rounded-full">
              Contact Us <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SolutionTemplate;
