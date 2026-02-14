import { Code, Megaphone, Lightbulb, Briefcase, GraduationCap, Palette } from 'lucide-react';

const UseCases = () => {
  const useCases = [
    {
      icon: <Code className="w-10 h-10" />,
      title: "Software Development",
      description: "Manage sprints, track bugs, and coordinate releases with your development team.",
      color: "text-blue-500"
    },
    {
      icon: <Megaphone className="w-10 h-10" />,
      title: "Marketing Campaigns",
      description: "Plan campaigns, manage content calendars, and track deliverables across channels.",
      color: "text-purple-500"
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Product Development",
      description: "From ideation to launch, manage your entire product lifecycle in one place.",
      color: "text-yellow-500"
    },
    {
      icon: <Briefcase className="w-10 h-10" />,
      title: "Consulting Projects",
      description: "Organize client projects, track billable hours, and manage deliverables efficiently.",
      color: "text-green-500"
    },
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: "Education & Research",
      description: "Coordinate research projects, manage assignments, and collaborate with students.",
      color: "text-red-500"
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "Creative Teams",
      description: "Manage design projects, review cycles, and creative workflows with ease.",
      color: "text-pink-500"
    }
  ];

  return (
    <section id="use-cases" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Built for Every Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're a startup or an enterprise, our platform adapts to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className={`${useCase.color} mb-4`}>
                {useCase.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-foreground">{useCase.title}</h3>
              <p className="text-muted-foreground">{useCase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
