import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, ExternalLink } from "lucide-react";

const WorkPage = () => {
  const projects = [
    {
      title: "AI-Powered Manufacturing Platform",
      category: "Manufacturing · AI Automation",
      description: "Reduced production costs by 35% through intelligent inventory management and predictive maintenance",
      image: "/assets/menufacturing.jpg",
      tags: ["Computer Vision", "Predictive AI", "IoT Integration"]
    },
    {
      title: "Healthcare Patient Portal",
      category: "Healthcare · Web Platform",
      description: "Streamlined patient care with AI-assisted diagnosis and automated appointment scheduling",
      image: "/assets/healthcare.jpg",
      tags: ["HIPAA Compliant", "AI Chatbot", "EHR Integration"]
    },
    {
      title: "Insurance Claims Automation",
      category: "Insurance · Process Automation",
      description: "Decreased claim processing time by 60% using intelligent document extraction",
      image: "/assets/insurence.jpg",
      tags: ["Document AI", "RPA", "ML Models"]
    },
    {
      title: "Real Estate CRM Platform",
      category: "Real Estate · SaaS",
      description: "Built comprehensive property management system with AI-powered lead scoring",
      image: "/assets/realestate.jpg",
      tags: ["React", "Node.js", "Machine Learning"]
    },
    {
      title: "E-Commerce Platform Redesign",
      category: "Retail · UI/UX",
      description: "Increased conversion rate by 45% through modern design and personalized recommendations",
      image: "/assets/featured-1.jpg",
      tags: ["UI/UX Design", "A/B Testing", "Personalization"]
    },
    {
      title: "Financial Analytics Dashboard",
      category: "Finance · Data Visualization",
      description: "Real-time financial insights platform with predictive analytics and custom reporting",
      image: "/assets/featured-2.jpg",
      tags: ["Data Analytics", "Interactive Charts", "API Integration"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground -mt-36">
      <SEO 
        title="Our Work - Client Projects & Case Studies | AutoStacks"
        description="Discover AutoStacks client success stories across manufacturing, healthcare, insurance, and real estate. See how our AI solutions drive business results."
        keywords="AutoStacks work, client projects, case studies, AI success stories, manufacturing AI, healthcare AI, insurance automation"
        url="/work"
      />
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative w-full min-h-[100vh] flex items-center justify-center px-6 md:px-12 overflow-hidden bg-background">
          <div className="absolute inset-0">
            <img
              src="/assets/work-hero.jpg"
              alt="Our Work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-background"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-lg">
              Our Work & Success Stories
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Explore how we've helped businesses across industries transform their operations
              with innovative AI solutions and cutting-edge technology.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-6 md:px-12 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Featured Projects
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                A showcase of our recent work and the impact we've created for our clients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <article
                  key={index}
                  className="group rounded-xl overflow-hidden border bg-card hover:shadow-xl transition-all hover:-translate-y-2"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="flex items-center text-primary font-semibold hover:gap-2 transition-all">
                      View Case Study <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-6 md:px-12 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center p-8 rounded-xl border bg-card">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="text-center p-8 rounded-xl border bg-card">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center p-8 rounded-xl border bg-card">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Industries Served</div>
              </div>
              <div className="text-center p-8 rounded-xl border bg-card">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Support Available</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 md:px-12 bg-background">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how we can help transform your business with innovative solutions
            </p>
            <Button className="px-8 py-6 text-lg rounded-full">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WorkPage;
