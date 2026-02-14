import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MessageSquare, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="Contact AutoStacks - Get in Touch for AI Solutions"
        description="Contact AutoStacks for AI chatbot development, web & mobile app development, UI/UX design, and digital transformation services. Let's discuss your project."
        keywords="contact AutoStacks, AI development inquiry, chatbot development contact, web development services, mobile app development"
        url="/contact"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact AutoStacks",
          "description": "Get in touch with AutoStacks for AI and digital transformation services"
        }}
      />
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-32 px-4 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Let’s talk about your next AI project
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Share a bit about what you’re building or exploring. Whether it's an AI assistant,
              ML model, or a full product, we’ll help you figure out the best next step.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs md:text-sm text-muted-foreground">
              <span className="px-3 py-1 rounded-full border border-border/60 bg-background/60 transition-all hover:border-primary/60 hover:text-primary hover:bg-primary/5">
                Discovery & strategy workshops
              </span>
              <span className="px-3 py-1 rounded-full border border-border/60 bg-background/60 transition-all hover:border-primary/60 hover:text-primary hover:bg-primary/5">
                AI product & platform builds
              </span>
              <span className="px-3 py-1 rounded-full border border-border/60 bg-background/60 transition-all hover:border-primary/60 hover:text-primary hover:bg-primary/5">
                Long‑term support & MLOps
              </span>
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1.25fr)] gap-10">
            {/* Contact Form */}
            <div className="bg-card/80 rounded-2xl p-6 md:p-8 border border-border/80 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-semibold">
                    Tell us about your project
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground mt-1">
                    A few sentences are enough for us to understand if and how we can help.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project section */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2 text-muted-foreground">
                      Project / Subject
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="AI assistant for support, ML forecasting, internal tools..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2 text-muted-foreground">
                      What are you trying to achieve?
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share context, current stack, timelines or any links that help us understand your situation."
                      rows={6}
                      required
                    />
                  </div>
                </div>

                {/* Contact details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2 text-muted-foreground">
                      Your name
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-2 text-muted-foreground">
                      Work email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between pt-2">
                  <p className="text-xs text-muted-foreground max-w-xs">
                    We’ll never share your details. Expect a thoughtful reply, not spam.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto px-8 transition-transform hover:translate-y-[-1px] active:translate-y-0"
                  >
                    Send message
                  </Button>
                </div>
              </form>
            </div>

            {/* Contact Info & Stats */}
            <div className="space-y-6">
              <div className="bg-card/80 rounded-2xl p-6 border border-border/80 shadow-xl backdrop-blur-sm space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary" />
                  Talk to the team
                </h3>
                <p className="text-sm text-muted-foreground">
                  Prefer email? Reach out directly and we’ll usually respond within one business
                  day.
                </p>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="font-medium">Project & sales</p>
                    <p className="text-primary">sales@autostacks.com</p>
                  </div>
                  <div>
                    <p className="font-medium">Support</p>
                    <p className="text-primary">support@autostacks.com</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-border/70 bg-background/60 p-4 transition-transform transition-shadow hover:-translate-y-0.5 hover:shadow-lg">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Response time
                  </p>
                  <p className="text-xl font-semibold">&lt; 24h</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    For most project inquiries.
                  </p>
                </div>
                <div className="rounded-xl border border-border/70 bg-background/60 p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Time zones
                  </p>
                  <p className="text-xl font-semibold">Nepal & beyond</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Serving clients across EU, US and Asia.
                  </p>
                </div>
              </div>

              <div className="bg-card/80 border border-border/80 rounded-2xl p-6 flex gap-3">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Based in Nepal, working globally</h3>
                  <p className="text-sm text-muted-foreground">
                    Our core team operates from Biratnagar and across Nepal, collaborating
                    remotely with partners around the world.
                  </p>
                </div>
              </div>

              <div className="bg-card/80 border border-border/80 rounded-2xl p-5 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Book a 30‑minute call</h3>
                    <p className="text-sm text-muted-foreground">
                      Skip the form and jump straight into a discovery call with our team.
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="whitespace-nowrap transition-transform hover:-translate-y-0.5"
                >
                  Schedule call
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

// Simple keyframes for fade/slide-up animation
// Tailwind doesn't know this name, but arbitrary animate-[...] class above will use it
// via global CSS in your app (if not already defined, add in globals).

export default Contact;
