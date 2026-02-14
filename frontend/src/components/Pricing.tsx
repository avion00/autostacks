
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

const Pricing = () => {
  const plans = [
    {
      name: "Professional",
      price: "$19.99",
      period: "monthly",
      yearlyPrice: "$119.99/yearly",
      description: "A beautiful, simple website.",
      features: [
        "10 Pages Responsive Website",
        "5 PPC Campaigns",
        "10 SEO Keywords",
        "5 Facebook Campaigns",
        "2 Video Campaigns"
      ],
      buttonText: "Get Started Today",
      buttonVariant: "outline",
      popular: false
    },
    {
      name: "Standard",
      price: "$19.99",
      period: "monthly",
      yearlyPrice: "$119.99/yearly",
      description: "Small Team",
      features: [
        "50 Pages Responsive Website",
        "Unlimited PPC Campaigns",
        "Unlimited SEO Keywords",
        "Unlimited Facebook",
        "Unlimited Video Campaigns"
      ],
      buttonText: "Get Started Today",
      buttonVariant: "default",
      popular: true
    },
    {
      name: "Ultimate",
      price: "$19.99",
      period: "monthly",
      yearlyPrice: "$119.99/yearly",
      description: "Large Team",
      features: [
        "80 Pages Responsive Website",
        "Unlimited PPC Campaigns",
        "100 SEO Keywords",
        "Unlimited Video Campaigns",
        "200 Video Campaigns"
      ],
      buttonText: "Get Started Today",
      buttonVariant: "outline",
      popular: false
    }
  ];
  
  return (
    <section id="pricing" className="w-full py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold">Pricing Plan</p>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            Find the Right Plan.
          </h2>
          <p className="text-muted-foreground text-lg">
            Flexible pricing options for freelancers and design teams.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`p-6 rounded-xl border flex flex-col h-full ${
                plan.popular 
                  ? "border-primary/50 cosmic-glow bg-card" 
                  : "border-border cosmic-gradient bg-card"
              } transition-all duration-300 relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm rounded-full font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="mb-auto">
                <h3 className="text-2xl font-medium tracking-tighter mb-1 text-foreground">{plan.name}</h3>
                
                <div className="mb-4">
                  <div className="text-3xl font-bold tracking-tighter text-foreground">{plan.price}</div>
                  {plan.period && <div className="text-sm text-muted-foreground">/ {plan.period}</div>}
                  {plan.yearlyPrice && <div className="text-sm text-muted-foreground mt-1">{plan.yearlyPrice}</div>}
                </div>
                
                <p className="text-muted-foreground mb-6">{plan.description}</p>
                
                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12L10 17L19 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  className={
                    plan.buttonVariant === "default" 
                      ? "w-full bg-primary text-primary-foreground hover:bg-primary/90" 
                      : "w-full border-border text-foreground hover:bg-muted"
                  }
                  variant={plan.buttonVariant as "default" | "outline"}
                >
                  {plan.buttonText}
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center text-muted-foreground">
          Have questions? <a href="#" className="text-primary hover:underline">Contact our sales team</a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
