import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Target, Zap, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team-First Approach",
      description: "We believe great software empowers great teams. Every feature we build is designed with collaboration in mind."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Focus on Results",
      description: "We help teams achieve their goals by providing the tools they need to stay organized and productive."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Innovation",
      description: "We continuously improve our platform based on user feedback and emerging technologies."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer Success",
      description: "Your success is our success. We're committed to providing exceptional support and resources."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
              About TaskFlow
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We're on a mission to help teams work smarter, not harder. TaskFlow was built to solve the challenges of modern project management.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                TaskFlow was born out of frustration with overcomplicated project management tools. Our founders, experienced project managers and software engineers, noticed that teams were spending more time managing their tools than actually doing the work.
              </p>
              <p>
                In 2023, we set out to create something different—a platform that's powerful yet simple, feature-rich yet intuitive. We wanted to build a tool that teams would actually enjoy using.
              </p>
              <p>
                Today, TaskFlow is trusted by thousands of teams worldwide, from startups to enterprises, helping them deliver projects faster and more efficiently.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground">
              Our Values
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-background rounded-2xl p-8 border border-border shadow-lg"
                >
                  <div className="text-primary mb-4">{value.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="p-8">
                <div className="text-5xl font-bold text-primary mb-3">10,000+</div>
                <div className="text-xl text-muted-foreground">Active Teams</div>
              </div>
              <div className="p-8">
                <div className="text-5xl font-bold text-primary mb-3">500K+</div>
                <div className="text-xl text-muted-foreground">Projects Managed</div>
              </div>
              <div className="p-8">
                <div className="text-5xl font-bold text-primary mb-3">99.9%</div>
                <div className="text-xl text-muted-foreground">Uptime</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
