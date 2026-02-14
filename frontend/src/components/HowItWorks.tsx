import { ArrowRight, FolderKanban, Users, Zap, BarChart3 } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FolderKanban className="w-8 h-8" />,
      title: "Create Your Project",
      description: "Set up your project workspace in seconds. Define your goals and invite your team members."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Invite Team Members",
      description: "Collaborate seamlessly with your team. Assign roles and permissions to maintain security."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Organize Tasks",
      description: "Create tasks, set deadlines, and track progress with our intuitive kanban boards."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Track Progress",
      description: "Monitor project analytics and team performance with real-time insights and reports."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in minutes and manage your projects like a pro
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-background rounded-2xl p-6 border border-border shadow-lg hover:shadow-xl transition-shadow h-full">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  {step.icon}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-semibold text-primary">Step {index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-primary/30 w-8 h-8" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
