import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { 
  Kanban, Users, Clock, BarChart3, 
  Bell, Lock, Zap, Globe, 
  FileText, MessageSquare, Calendar, Tag 
} from 'lucide-react';

const FeaturesPage = () => {
  const features = [
    {
      icon: <Kanban className="w-10 h-10" />,
      title: "Kanban Boards",
      description: "Visualize your workflow with customizable kanban boards. Drag and drop tasks between columns for effortless project management.",
      color: "text-blue-500"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Team Collaboration",
      description: "Work together seamlessly with real-time updates, team assignments, and role-based permissions.",
      color: "text-purple-500"
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "Time Tracking",
      description: "Track time spent on tasks and projects automatically. Get insights into team productivity and resource allocation.",
      color: "text-green-500"
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "Advanced Analytics",
      description: "Make data-driven decisions with comprehensive project analytics, performance metrics, and custom reports.",
      color: "text-orange-500"
    },
    {
      icon: <Bell className="w-10 h-10" />,
      title: "Smart Notifications",
      description: "Stay informed with intelligent notifications about task updates, deadlines, and team activities.",
      color: "text-red-500"
    },
    {
      icon: <Lock className="w-10 h-10" />,
      title: "Enterprise Security",
      description: "Bank-level encryption, SOC 2 compliance, and advanced security features to protect your data.",
      color: "text-indigo-500"
    },
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Automation",
      description: "Automate repetitive tasks with custom workflows, triggers, and integrations.",
      color: "text-yellow-500"
    },
    {
      icon: <Globe className="w-10 h-10" />,
      title: "API & Integrations",
      description: "Connect with your favorite tools through our robust API and pre-built integrations.",
      color: "text-cyan-500"
    },
    {
      icon: <FileText className="w-10 h-10" />,
      title: "File Management",
      description: "Upload, organize, and share files with your team. Support for all file types with version control.",
      color: "text-pink-500"
    },
    {
      icon: <MessageSquare className="w-10 h-10" />,
      title: "Comments & Mentions",
      description: "Communicate directly on tasks with threaded comments, @mentions, and rich text formatting.",
      color: "text-teal-500"
    },
    {
      icon: <Calendar className="w-10 h-10" />,
      title: "Calendar View",
      description: "Visualize deadlines and milestones in calendar view. Sync with Google Calendar and Outlook.",
      color: "text-violet-500"
    },
    {
      icon: <Tag className="w-10 h-10" />,
      title: "Custom Tags",
      description: "Organize tasks with custom tags and labels. Filter and search across your entire workspace.",
      color: "text-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="Features - AI Solutions & Digital Services | AutoStacks"
        description="Explore AutoStacks features: AI chatbot development, web & mobile app development, UI/UX design, automation solutions, and digital transformation services."
        keywords="AI features, chatbot features, web development features, mobile app features, automation tools, digital services"
        url="/features"
      />
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              Powerful Features for Modern Teams
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Everything you need to plan, track, and deliver exceptional projects
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-background rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className={`${feature.color} mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Ready to experience these features?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start your free trial today and see how TaskFlow can transform your team's productivity
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition-colors">
                Start Free Trial
              </button>
              <button className="px-8 py-4 border border-border rounded-full font-semibold hover:bg-muted transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;
