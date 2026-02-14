import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';
import { 
  Map, Home, Building2, Cpu, Wrench, Users, BookOpen, 
  Mail, FileText, Shield, Cookie, ChevronRight, Layers,
  Brain, Palette, Globe, Briefcase
} from 'lucide-react';

const Sitemap = () => {
  const sitemapSections = [
    {
      title: "Main Pages",
      icon: <Home className="w-5 h-5" />,
      links: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/company" },
        { name: "Features", path: "/features" },
        { name: "Portfolio", path: "/portfolio" },
        { name: "Our Work", path: "/work" },
        { name: "Blog", path: "/blog" },
        { name: "Contact", path: "/contact" },
        { name: "Authentication", path: "/auth" }
      ]
    },
    {
      title: "Industries We Serve",
      icon: <Building2 className="w-5 h-5" />,
      links: [
        { name: "Manufacturing", path: "/industries/manufacturing" },
        { name: "Healthcare", path: "/industries/healthcare" },
        { name: "Insurance", path: "/industries/insurance" },
        { name: "Real Estate", path: "/industries/real-estate" }
      ]
    },
    {
      title: "Manufacturing Solutions",
      icon: <Wrench className="w-5 h-5" />,
      links: [
        { name: "CAD to BOM Extraction", path: "/industries/manufacturing/cad-to-bom-extraction" },
        { name: "Visual Inspection", path: "/industries/manufacturing/visual-inspection" },
        { name: "Inventory Management", path: "/industries/manufacturing/inventory-management" },
        { name: "AI Quoting & Estimation", path: "/industries/manufacturing/ai-quoting-&-estimation" },
        { name: "P&ID Digitization", path: "/industries/manufacturing/p&id-digitization" },
        { name: "AI Customer Support", path: "/industries/manufacturing/ai-customer-support" },
        { name: "Document Search", path: "/industries/manufacturing/document-search" },
        { name: "Quality Control", path: "/industries/manufacturing/quality-control" }
      ]
    },
    {
      title: "Healthcare Solutions",
      icon: <Users className="w-5 h-5" />,
      links: [
        { name: "Medical Coding Assistant", path: "/industries/healthcare/medical-coding-assistant" },
        { name: "Claims Triage", path: "/industries/healthcare/claims-triage" },
        { name: "Patient FAQ Agent", path: "/industries/healthcare/patient-faq-agent" },
        { name: "Care Navigation", path: "/industries/healthcare/care-navigation" },
        { name: "Document Search", path: "/industries/healthcare/document-search" },
        { name: "RPA for Intake", path: "/industries/healthcare/rpa-for-intake" }
      ]
    },
    {
      title: "Insurance Solutions",
      icon: <Shield className="w-5 h-5" />,
      links: [
        { name: "FNOL Intake", path: "/industries/insurance/fnol-intake" },
        { name: "Claims Summaries", path: "/industries/insurance/claims-summaries" },
        { name: "Policy Q&A", path: "/industries/insurance/policy-qa" },
        { name: "Agent Assist", path: "/industries/insurance/agent-assist" },
        { name: "Document AI", path: "/industries/insurance/document-ai" }
      ]
    },
    {
      title: "Real Estate Solutions",
      icon: <Building2 className="w-5 h-5" />,
      links: [
        { name: "Lead Qualification", path: "/industries/real-estate/lead-qualification" },
        { name: "Property Doc Search", path: "/industries/real-estate/property-doc-search" },
        { name: "Comps Extractor", path: "/industries/real-estate/comps-extractor" },
        { name: "Scheduling Agent", path: "/industries/real-estate/scheduling-agent" }
      ]
    },
    {
      title: "AI & ML Services",
      icon: <Brain className="w-5 h-5" />,
      links: [
        { name: "AI Consulting", path: "/build/ai-consulting" },
        { name: "Agentic AI", path: "/build/agentic-ai" },
        { name: "Generative AI", path: "/build/generative-ai" },
        { name: "AI Chatbots", path: "/build/ai-chatbot" },
        { name: "Machine Learning", path: "/build/ml-development" }
      ]
    },
    {
      title: "Digital Services",
      icon: <Layers className="w-5 h-5" />,
      links: [
        { name: "UI/UX Design", path: "/services/ui-ux" },
        { name: "App Development", path: "/services/app-development" },
        { name: "Web Development", path: "/services/web-development" },
        { name: "Branding", path: "/services/branding" }
      ]
    },
    {
      title: "UI/UX Workflow",
      icon: <Palette className="w-5 h-5" />,
      links: [
        { name: "User Research & Personas", path: "/services/ui-ux/user-research-&-personas" },
        { name: "Wireframing & Low-Fidelity", path: "/services/ui-ux/wireframing-&-low-fidelity-mockups" },
        { name: "High-Fidelity Prototypes", path: "/services/ui-ux/high-fidelity-prototypes-(figma)" },
        { name: "Usability Testing", path: "/services/ui-ux/usability-testing" },
        { name: "Design System & Handoff", path: "/services/ui-ux/design-system-&-handoff" }
      ]
    },
    {
      title: "App Development Workflow",
      icon: <Cpu className="w-5 h-5" />,
      links: [
        { name: "Requirement Analysis", path: "/services/app-development/requirement-analysis" },
        { name: "Architecture & UI Integration", path: "/services/app-development/architecture-&-ui-integration" },
        { name: "API Development", path: "/services/app-development/api-development" },
        { name: "Testing & Debugging", path: "/services/app-development/testing-&-debugging" },
        { name: "Store Deployment", path: "/services/app-development/play-store-/-app-store-deployment" }
      ]
    },
    {
      title: "Web Development Workflow",
      icon: <Globe className="w-5 h-5" />,
      links: [
        { name: "UI Integration & Responsiveness", path: "/services/web-development/ui-integration-&-responsiveness" },
        { name: "Backend & Database Setup", path: "/services/web-development/backend-&-database-setup" },
        { name: "CMS / Admin Panel", path: "/services/web-development/cms-/-admin-panel-creation" },
        { name: "SEO & Performance", path: "/services/web-development/seo-&-performance-optimization" },
        { name: "Deployment & Maintenance", path: "/services/web-development/deployment-&-maintenance" }
      ]
    },
    {
      title: "Branding Workflow",
      icon: <Briefcase className="w-5 h-5" />,
      links: [
        { name: "Logo Design", path: "/services/branding/logo-design" },
        { name: "Typography & Colors", path: "/services/branding/typography-&-color-guidelines" },
        { name: "Brand Voice Development", path: "/services/branding/brand-voice-development" },
        { name: "Marketing Collateral", path: "/services/branding/marketing-collateral-design" },
        { name: "Social Media Identity", path: "/services/branding/social-media-identity" }
      ]
    },
    {
      title: "Legal & Policies",
      icon: <FileText className="w-5 h-5" />,
      links: [
        { name: "Terms and Conditions", path: "/terms" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Cookie Policy", path: "/cookies" }
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-primary/5 to-background border-b border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Map className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Sitemap
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore all pages and resources available on AutoStacks. Find exactly what you're looking for with our comprehensive site map.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-8 px-4 border-b border-border bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{sitemapSections.length}</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {sitemapSections.reduce((acc, section) => acc + section.links.length, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Pages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4</div>
                <div className="text-sm text-muted-foreground">Industries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">20+</div>
                <div className="text-sm text-muted-foreground">Solutions</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sitemap Content */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {sitemapSections.map((section, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      {section.icon}
                    </div>
                    <h2 className="text-lg font-semibold text-foreground">
                      {section.title}
                    </h2>
                  </div>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          to={link.path}
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
                        >
                          <ChevronRight className="w-3 h-3 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                          <span className="hover:underline">{link.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-semibold mb-4 text-foreground">
                  Can't Find What You're Looking For?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Our team is here to help you navigate our services and find the perfect solution for your needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Us
                  </Link>
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background text-foreground border border-border rounded-lg hover:bg-muted transition-colors"
                  >
                    <Home className="w-4 h-4" />
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>

            {/* SEO Note */}
            <div className="mt-8 p-4 bg-muted/50 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground text-center">
                <strong>Note:</strong> This HTML sitemap is designed for users. 
                For search engines, we also maintain an XML sitemap at{" "}
                <code className="px-2 py-0.5 bg-muted rounded text-xs">/sitemap.xml</code>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Sitemap;
