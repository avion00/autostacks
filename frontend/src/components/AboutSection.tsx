import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const AboutSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Quote request sent!",
      description: "We'll get back to you soon.",
    });
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm text-primary font-semibold mb-3">About Us</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              We design, code, and create digital experiences that inspire.
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                We're a team of passionate developers, designers, and innovators dedicated to crafting powerful digital solutions that help businesses grow. From websites and mobile apps to AI and SEO services, we blend creativity with technology to deliver meaningful results.
              </p>
              <p>
                Our approach is simple — understand your goals, build with precision, and deliver solutions that make an impact. With a focus on innovation, quality, and user experience, we turn ideas into reality that drives success.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-background rounded-2xl p-8 border border-border shadow-lg">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Get a free quote now</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Email</label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">Company</label>
                <Input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-foreground">How can we help you?</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows={4}
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
