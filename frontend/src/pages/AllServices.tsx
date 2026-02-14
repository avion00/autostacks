import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Link } from 'react-router-dom';
import { 
  Bot, MessageSquare, Mail, Brain, Code, Smartphone, Globe, 
  Palette, ShoppingCart, Search, Users, Briefcase, Wrench,
  Database, Workflow, PenTool, Package, TrendingUp, Megaphone
} from 'lucide-react';

const AllServices = () => {
  const serviceCategories = [
    {
      title: "AI SERVICES",
      icon: <Bot className="w-6 h-6" />,
      description: "Cutting-edge AI solutions for business automation and intelligence",
      services: [
        {
          name: "AI Chatbot Development",
          description: "Custom AI-powered chatbots for customer service, sales, and support automation",
          keywords: "AI chatbot, conversational AI, chatbot development, automated customer service",
          icon: <MessageSquare className="w-5 h-5" />
        },
        {
          name: "WhatsApp Chatbots",
          description: "WhatsApp Business API integration with intelligent chatbot solutions",
          keywords: "WhatsApp bot, WhatsApp Business API, WhatsApp automation",
          icon: <MessageSquare className="w-5 h-5" />
        },
        {
          name: "Webchat Chatbots",
          description: "Website chatbots for 24/7 customer engagement and lead generation",
          keywords: "webchat bot, website chatbot, live chat automation",
          icon: <MessageSquare className="w-5 h-5" />
        },
        {
          name: "Instagram / Facebook Chatbots",
          description: "Social media chatbots for Instagram and Facebook Messenger",
          keywords: "Instagram bot, Facebook Messenger bot, social media automation",
          icon: <MessageSquare className="w-5 h-5" />
        },
        {
          name: "Email Automation Bots",
          description: "Intelligent email automation for marketing and customer communication",
          keywords: "email automation, email bot, marketing automation",
          icon: <Mail className="w-5 h-5" />
        },
        {
          name: "AI Knowledgebase Systems",
          description: "Smart knowledge management systems with AI-powered search and retrieval",
          keywords: "AI knowledge base, intelligent search, information retrieval",
          icon: <Brain className="w-5 h-5" />
        },
        {
          name: "AI Integrations",
          description: "OpenAI, DeepSeek, Claude, and custom API integrations for your applications",
          keywords: "OpenAI integration, DeepSeek API, AI API integration, GPT integration",
          icon: <Brain className="w-5 h-5" />
        }
      ]
    },
    {
      title: "DEVELOPMENT SERVICES",
      icon: <Code className="w-6 h-6" />,
      description: "Full-stack development solutions for web, mobile, and enterprise applications",
      services: [
        {
          name: "Mobile App Development",
          description: "Native iOS and Android app development with React Native and Flutter",
          keywords: "iOS app development, Android app development, mobile app, React Native, Flutter",
          icon: <Smartphone className="w-5 h-5" />
        },
        {
          name: "Web Development",
          description: "Modern web applications using React, Next.js, Django, Node.js, and more",
          keywords: "web development, React development, Next.js, Django, Node.js, full-stack",
          icon: <Globe className="w-5 h-5" />
        },
        {
          name: "WordPress Website Development",
          description: "Custom WordPress websites with responsive design and SEO optimization",
          keywords: "WordPress development, WordPress website, CMS development",
          icon: <Globe className="w-5 h-5" />
        },
        {
          name: "WordPress Plugin Development",
          description: "Custom WordPress plugins to extend functionality and features",
          keywords: "WordPress plugin, custom plugin development, WordPress extension",
          icon: <Package className="w-5 h-5" />
        },
        {
          name: "Custom CRM Development",
          description: "Tailored CRM solutions for customer relationship management",
          keywords: "CRM development, custom CRM, customer management system",
          icon: <Database className="w-5 h-5" />
        },
        {
          name: "ERP / Admin Dashboard Development",
          description: "Enterprise resource planning and admin dashboard solutions",
          keywords: "ERP development, admin dashboard, enterprise software, business management",
          icon: <Database className="w-5 h-5" />
        },
        {
          name: "Automation & Workflow Systems",
          description: "Business process automation and workflow management systems",
          keywords: "workflow automation, business automation, process automation, workflow management",
          icon: <Workflow className="w-5 h-5" />
        }
      ]
    },
    {
      title: "DESIGN SERVICES",
      icon: <Palette className="w-6 h-6" />,
      description: "Creative design solutions for digital products and brand identity",
      services: [
        {
          name: "UI/UX Design",
          description: "User interface and experience design for web and mobile applications",
          keywords: "UI design, UX design, user interface, user experience, app design",
          icon: <PenTool className="w-5 h-5" />
        },
        {
          name: "Graphic Design",
          description: "Professional graphic design for digital and print media",
          keywords: "graphic design, visual design, digital graphics, print design",
          icon: <PenTool className="w-5 h-5" />
        },
        {
          name: "Brand Identity Design",
          description: "Complete brand identity including logo, colors, and brand guidelines",
          keywords: "brand identity, logo design, branding, brand guidelines, corporate identity",
          icon: <PenTool className="w-5 h-5" />
        },
        {
          name: "Website Redesign",
          description: "Modern website redesign to improve user experience and conversions",
          keywords: "website redesign, web redesign, site makeover, UI refresh",
          icon: <Globe className="w-5 h-5" />
        }
      ]
    },
    {
      title: "ECOMMERCE",
      icon: <ShoppingCart className="w-6 h-6" />,
      description: "Complete e-commerce solutions for online selling and business growth",
      services: [
        {
          name: "Shopify Store Development",
          description: "Custom Shopify stores with themes, apps, and integrations",
          keywords: "Shopify development, Shopify store, e-commerce website, online store",
          icon: <ShoppingCart className="w-5 h-5" />
        },
        {
          name: "WooCommerce Development",
          description: "WooCommerce stores on WordPress with custom features and plugins",
          keywords: "WooCommerce development, WordPress e-commerce, online shop, WooCommerce store",
          icon: <ShoppingCart className="w-5 h-5" />
        }
      ]
    },
    {
      title: "EXTRA SERVICES",
      icon: <Wrench className="w-6 h-6" />,
      description: "Additional services to boost your online presence and business growth",
      services: [
        {
          name: "SEO Services",
          description: "Search engine optimization to improve rankings and organic traffic",
          keywords: "SEO services, search engine optimization, Google ranking, organic traffic",
          icon: <Search className="w-5 h-5" />
        },
        {
          name: "Social Media Management",
          description: "Complete social media strategy, content creation, and management",
          keywords: "social media management, social media marketing, content creation, SMM",
          icon: <Megaphone className="w-5 h-5" />
        },
        {
          name: "Business Consulting & Digital Strategy",
          description: "Strategic consulting for digital transformation and business growth",
          keywords: "business consulting, digital strategy, digital transformation, business growth",
          icon: <Briefcase className="w-5 h-5" />
        }
      ]
    }
  ];

  const allServicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "AutoStacks Complete Services List",
    "description": "Comprehensive list of all services offered by AutoStacks",
    "numberOfItems": serviceCategories.reduce((acc, cat) => acc + cat.services.length, 0),
    "itemListElement": serviceCategories.flatMap((category, catIndex) =>
      category.services.map((service, serviceIndex) => ({
        "@type": "Service",
        "position": catIndex * 10 + serviceIndex + 1,
        "name": service.name,
        "description": service.description,
        "provider": {
          "@type": "Organization",
          "name": "AutoStacks",
          "url": "https://autostacks.com"
        },
        "areaServed": {
          "@type": "Country",
          "name": "Global"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": service.name,
          "itemListElement": {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": service.name,
              "description": service.description
            }
          }
        }
      }))
    )
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO 
        title="All Services - AI Chatbots, Web & Mobile Development, Design, E-commerce | AutoStacks"
        description="Complete list of AutoStacks services: AI chatbot development (WhatsApp, Instagram, Facebook), mobile app development (iOS/Android), web development (React, Next.js, Django), WordPress development, UI/UX design, Shopify/WooCommerce, SEO, and digital strategy consulting."
        keywords="AI chatbot development, WhatsApp chatbots, webchat chatbots, Instagram chatbots, Facebook chatbots, email automation, AI knowledgebase, OpenAI integration, DeepSeek API, mobile app development, iOS development, Android development, web development, React, Next.js, Django, WordPress development, WordPress plugins, CRM development, ERP systems, admin dashboards, automation systems, workflow management, UI/UX design, graphic design, brand identity, website redesign, Shopify development, WooCommerce, SEO services, social media management, business consulting, digital strategy"
        url="/services"
        structuredData={allServicesSchema}
      />
      
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Our Complete Service Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              From AI-powered chatbots to full-stack development, UI/UX design to digital marketing - 
              we provide end-to-end technology solutions for your business growth.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="px-4 py-2 bg-primary/10 rounded-full">
                {serviceCategories.reduce((acc, cat) => acc + cat.services.length, 0)}+ Services
              </span>
              <span className="px-4 py-2 bg-primary/10 rounded-full">
                5 Service Categories
              </span>
              <span className="px-4 py-2 bg-primary/10 rounded-full">
                Global Delivery
              </span>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="py-8 px-4 border-y border-border bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3">
              {serviceCategories.map((category) => (
                <a
                  key={category.title}
                  href={`#${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-4 py-2 rounded-full bg-background hover:bg-primary/10 transition-colors text-sm font-medium"
                >
                  {category.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {serviceCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                id={category.title.toLowerCase().replace(/\s+/g, '-')}
                className="mb-16 scroll-mt-24"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {category.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-foreground">
                      {category.title}
                    </h2>
                    <p className="text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-8">
                  {category.services.map((service, serviceIndex) => (
                    <div
                      key={serviceIndex}
                      className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-all hover:border-primary/50"
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-foreground flex-1">
                          {service.name}
                        </h3>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.keywords.split(', ').slice(0, 3).map((keyword, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                      <Link
                        to="/contact"
                        className="mt-4 inline-flex items-center text-primary hover:text-primary/80 text-sm font-medium"
                      >
                        Get Started →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how our services can help you achieve your goals. 
              Get a free consultation and project quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                Start Your Project
              </Link>
              <Link
                to="/portfolio"
                className="px-8 py-3 bg-background text-foreground border border-border rounded-lg hover:bg-muted transition-colors font-medium"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-foreground">
              Why Choose AutoStacks for Your Technology Needs?
            </h2>
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <p className="text-muted-foreground mb-4">
                AutoStacks is a leading technology company specializing in AI-powered solutions, 
                custom software development, and digital transformation services. With expertise in 
                AI chatbot development, mobile app development, web development, and UI/UX design, 
                we help businesses leverage technology for growth and innovation.
              </p>
              <h3 className="text-xl font-semibold mt-6 mb-3 text-foreground">
                Our Expertise Includes:
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong>AI Chatbot Development:</strong> WhatsApp, Instagram, Facebook, webchat, and email automation bots</li>
                <li>• <strong>Mobile Development:</strong> Native iOS and Android apps using React Native and Flutter</li>
                <li>• <strong>Web Development:</strong> React, Next.js, Django, Node.js, and WordPress solutions</li>
                <li>• <strong>E-commerce:</strong> Shopify and WooCommerce store development</li>
                <li>• <strong>Design Services:</strong> UI/UX design, graphic design, and brand identity</li>
                <li>• <strong>Digital Marketing:</strong> SEO services and social media management</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                Based in Nepal, we serve clients globally with cutting-edge technology solutions 
                that drive business success. Whether you need an AI chatbot for customer service, 
                a mobile app for your business, or a complete digital transformation strategy, 
                AutoStacks has the expertise to deliver results.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default AllServices;
