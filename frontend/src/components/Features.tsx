
import React, { useState, useEffect, useRef } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Layers, Grid3x3, ListCheck, LayoutDashboard, TrendingUp, Briefcase } from "lucide-react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const [openFeature, setOpenFeature] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate header
      gsap.from(headerRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
        }
      });

      // Animate cards with stagger
      gsap.from(".feature-card", {
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);
  
  const features = [
    {
      title: "App Development",
      description: "We create innovative mobile and web applications that transform the way businesses connect with their audiences.",
      expandedDescription: "Our app development solutions are designed to deliver engaging user experiences across mobile and web platforms. We build scalable, high-performance applications using the latest technologies, ensuring your business stays ahead in the digital landscape.",
      icon: (
        <Layers size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Web Development",
      description: "We build cutting-edge mobile and web applications that empower businesses to connect with their audiences more effectively.",
      expandedDescription: "Create modern, responsive websites that drive results. Our web development team crafts beautiful, functional websites optimized for performance, SEO, and user experience. From simple landing pages to complex web applications.",
      icon: (
        <Grid3x3 size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "SEO",
      description: "We deliver powerful SEO strategies that help your business rank higher, reach the right audience, and grow organically.",
      expandedDescription: "Boost your online visibility with our comprehensive SEO services. We optimize your website, content, and online presence to rank higher in search results, attract quality traffic, and convert visitors into customers.",
      icon: (
        <LayoutDashboard size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "AI Solution",
      description: "We create intelligent AI solutions that help businesses automate operations, gain deep insights, and make smarter decisions through data-driven innovation.",
      expandedDescription: "Harness the power of artificial intelligence to transform your business. From machine learning models to intelligent automation, we build AI solutions that solve real business problems and drive measurable results.",
      icon: (
        <ListCheck size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Digital Marketing",
      description: "We execute data-driven digital marketing strategies that combine SEO, targeted PPC campaigns, content marketing, and conversion rate optimization to maximize your online visibility and lead generation.",
      expandedDescription: "Our approach begins with comprehensive market research and competitor analysis to develop customized campaigns tailored to your specific business objectives. We continuously monitor performance metrics, conduct A/B testing, and refine strategies to ensure optimal ROI.",
      icon: (
        <TrendingUp size={24} className="text-cosmic-accent" />
      )
    },
    {
      title: "Portfolio Solutions",
      description: "We craft powerful brand identities through strategic design, marketing collateral, and digital assets that effectively communicate your values and stand out from competitors.",
      expandedDescription: "Our designs ensure brand consistency across all platforms—print, packaging, web, and social media. We merge creativity with market insights to develop cohesive visuals that connect with your audience, fostering customer loyalty and recognition in today's competitive marketplace.",
      icon: (
        <Briefcase size={24} className="text-cosmic-accent" />
      )
    }
  ];
  
  const toggleFeature = (index: number) => {
    setOpenFeature(openFeature === index ? null : index);
  };
  
  return (
    <section ref={sectionRef} id="features" className="w-full py-12 md:py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div ref={headerRef} className="text-center space-y-3 max-w-3xl mx-auto">
          <p className="text-sm text-primary font-semibold">What We Can Do For You</p>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter">
            Services we can help you with
          </h2>
          <p className="text-cosmic-muted text-lg">
            We offer a complete range of digital solutions designed to help your business grow, perform, and succeed in the modern world. From mobile apps to AI automation, our expert team combines innovation and strategy to deliver impactful results for your brand.
          </p>
        </div>
        
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Collapsible
              key={index}
              open={openFeature === index}
              onOpenChange={() => toggleFeature(index)}
              className={`feature-card rounded-xl border ${openFeature === index ? 'border-cosmic-light/40' : 'border-cosmic-light/20'} cosmic-gradient transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              <CollapsibleTrigger className="w-full text-left p-6 flex flex-col">
                <div className="flex justify-between items-start">
                  <div className="h-16 w-16 rounded-full bg-cosmic-light/10 flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-cosmic-muted transition-transform duration-200 ${
                      openFeature === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <h3 className="text-xl font-medium tracking-tighter mb-3">{feature.title}</h3>
                <p className="text-cosmic-muted">{feature.description}</p>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-6 pb-6 pt-2">
                <div className="pt-3 border-t border-cosmic-light/10">
                  <p className="text-cosmic-muted">{feature.expandedDescription}</p>
                  <div className="mt-4 flex justify-end">
                    <button className="text-cosmic-accent hover:text-cosmic-accent/80 text-sm font-medium">
                      Learn more →
                    </button>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
