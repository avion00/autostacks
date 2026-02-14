import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: "EcoShop",
      category: "Web Development",
      image: "/placeholder.svg"
    },
    {
      title: "HealthTrack Pro",
      category: "App Development"
    },
    {
      title: "EduPortal",
      category: "App Development"
    },
    {
      title: "FitGo Fitness Tracker",
      category: "App Development"
    },
    {
      title: "ExpenseWise Pro",
      category: "Web Development"
    },
    {
      title: "TaskMaster Pro",
      category: "UI/UX Design"
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(filterRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });

      gsap.from(".portfolio-card", {
        y: 80,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="Portfolio - Our Work & Projects | AutoStacks"
        description="View AutoStacks portfolio showcasing AI chatbot projects, web & mobile applications, UI/UX designs, and digital transformation solutions for clients worldwide."
        keywords="AutoStacks portfolio, AI projects, chatbot projects, web development portfolio, mobile app portfolio, case studies"
        url="/portfolio"
      />
      <Header />
      <main ref={sectionRef} className="flex-1">
        <section className="w-full py-20 md:py-32 px-6 md:px-12 cosmic-gradient">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
                Our <span className="text-cosmic-accent">Portfolio</span>
              </h1>
              <p className="text-xl text-cosmic-muted max-w-2xl mx-auto">
                Explore our latest projects and see how we bring ideas to life
              </p>
            </div>

            <div ref={filterRef} className="flex flex-wrap justify-center gap-4">
              <Button variant="default" className="rounded-full">All</Button>
              <Button variant="outline" className="rounded-full">Web Development</Button>
              <Button variant="outline" className="rounded-full">App Development</Button>
              <Button variant="outline" className="rounded-full">UI/UX Design</Button>
            </div>

            <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className="portfolio-card group relative overflow-hidden rounded-xl aspect-video bg-cosmic-light/10 border border-cosmic-light/20 hover:border-cosmic-accent/50 transition-all duration-300 cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-cosmic-dark via-cosmic-dark/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6 space-y-2">
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    <p className="text-cosmic-muted">{project.category}</p>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="h-12 w-12 rounded-full bg-cosmic-accent/20 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-cosmic-accent text-2xl">→</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
