import React from "react";
import { Brain, Code, Palette, BarChart } from "lucide-react";

const departments = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "LLM engineers, data scientists and MLOps experts turning models into products.",
    teamSize: "15+ specialists",
  },
  {
    icon: Code,
    title: "Product Engineering",
    description:
      "Full‑stack teams shipping dashboards, APIs and cloud‑native platforms.",
    teamSize: "25+ engineers",
  },
  {
    icon: Palette,
    title: "Design & Research",
    description:
      "Product designers and UX writers crafting human‑centred AI experiences.",
    teamSize: "10+ designers",
  },
  {
    icon: BarChart,
    title: "Strategy & Delivery",
    description:
      "PMs and consultants aligning AI work with clear business outcomes.",
    teamSize: "8+ partners",
  },
];

// Example team data — replace image paths with your real team photos in /public
const teamMembers = [{
    name: "Abhishek Kr. Chaudhary",
    role: "Senior Full Stack Developer",
    image: "/team/abhishek.png",
    expertise: ["React", "Django", "Dev Ops", "Mobile App", "System Programming"],
    location: "Biratnagar, Nepal",
  },
  {
    name: "Sagar Sah",
    role: "Lead AI Engineer",
    image: "/team/sagar.png",
    expertise: ["LLMs", "RAG", "Python", "MLOps"],
    location: "Biratnagar, Nepal",
  },
  
  {
    name: "Om Prakash Mandal",
    role: "Wordpress & SEO expert",
    image: "/team/om-prakash1.png",
    expertise: ["Wordpress Plugin", "SEO", "Wordpress developer"],
    location: "Biratnagar, Nepal",
  },
  {
    name: "Mahesh Yadav",
    role: "Backend Developer",
    image: "/team/mahesh.png",
    expertise: ["Backend developer", "Logic flow", "Prototyping"],
    location: "Saptari, Nepal",
  },
  {
    name: "Aakash Yadav",
    role: "UI-UX Designer",
    image: "/team/aakash1.png",
    expertise: ["UI/UX", "System Design", "Prototyping"],
    location: "Kathari, Nepal",
  },
  // {
  //   name: "Rusha Khadka",
  //   role: "Content Creator",
  //   image: "/team/rusha.jpg",
  //   expertise: ["Discovery", "Roadmapping", "Stakeholder Alignment"],
  //   location: "Remote",
  // },
];

const CompanyTeam = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 space-y-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">
            People Behind the Platform
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-1 tracking-tight">
            Meet Our Team
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Cross‑functional AI, product and engineering teams that turn ideas into
            production systems.
          </p>
        </div>

        {/* Department overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {departments.map((dept, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-border/60 bg-card/70 backdrop-blur-sm flex flex-col gap-2 hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <dept.icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {dept.title}
                  </span>
                  <span className="text-[11px] text-muted-foreground uppercase tracking-wide">
                    {dept.teamSize}
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {dept.description}
              </p>
            </div>
          ))}
        </div>

        {/* Team members grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {teamMembers.map((member) => (
            <div
              key={member.name}
              className="relative rounded-3xl overflow-hidden bg-card/80 border border-border/70 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1 transition-all group"
            >
              {/* Image banner */}
              <div className="relative h-96 w-full overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              </div>

              {/* Content area similar to blog card */}
              <div className="absolute inset-x-0 bottom-0 p-5 pt-10 flex flex-col gap-3 bg-gradient-to-t from-background/95 via-background/80 to-transparent">
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-[0.18em]">
                    {member.location || "Remote"}
                  </p>
                  <h3 className="mt-1 text-base md:text-lg font-semibold text-foreground line-clamp-1">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-primary uppercase tracking-wide mt-0.5">
                    {member.role}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-1">
                  {member.expertise.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-primary/5 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join our team CTA */}
        <div className="text-center bg-primary/5 p-8 rounded-2xl border border-primary/20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold mb-3">Join Our Growing Team</h3>
          <p className="text-muted-foreground mb-6">
            We’re always looking for engineers, designers and product minds who want to
            build the next generation of AI‑powered products.
          </p>
          <button className="px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-all text-sm font-medium">
            View Open Positions
          </button>
        </div>
      </div>
    </section>
  );
};

export default CompanyTeam;
