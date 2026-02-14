import React from "react";
import { CheckCircle2 } from "lucide-react";

const WebDevExpertise = () => {
  const technologies = {
    frontend: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS", "Redux"],
    backend: ["Node.js", "Express", "Python", "Django", "PostgreSQL", "MongoDB"],
    devops: ["AWS", "Docker", "CI/CD", "Kubernetes", "Nginx", "GitHub Actions"],
    tools: ["Git", "Webpack", "Vite", "Jest", "Cypress", "Figma Integration"]
  };

  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We leverage the latest technologies and best practices to build robust web applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-xl border bg-card">
            <h3 className="text-2xl font-semibold mb-6 text-primary">Frontend Development</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.frontend.map((tech, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-xl border bg-card">
            <h3 className="text-2xl font-semibold mb-6 text-primary">Backend Development</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.backend.map((tech, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-xl border bg-card">
            <h3 className="text-2xl font-semibold mb-6 text-primary">DevOps & Infrastructure</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.devops.map((tech, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-xl border bg-card">
            <h3 className="text-2xl font-semibold mb-6 text-primary">Tools & Workflow</h3>
            <div className="grid grid-cols-2 gap-4">
              {technologies.tools.map((tech, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-muted-foreground">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevExpertise;
