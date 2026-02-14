import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, FileText, AlertCircle, Scale, Globe, Lock, Mail, Calendar } from 'lucide-react';

const TermsAndConditions = () => {
  const lastUpdated = "January 1, 2025";
  const effectiveDate = "January 1, 2025";

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      icon: <FileText className="w-5 h-5" />,
      content: [
        "By accessing or using AutoStacks' services, including our website, AI solutions, and digital services, you agree to be bound by these Terms and Conditions.",
        "If you are using our services on behalf of an organization, you represent that you have the authority to bind that organization to these terms.",
        "We reserve the right to update these terms at any time. Continued use of our services after changes constitutes acceptance of the new terms."
      ]
    },
    {
      id: "services",
      title: "2. Services Description",
      icon: <Globe className="w-5 h-5" />,
      content: [
        "AutoStacks provides cutting-edge AI solutions, digital transformation services, and technology consulting including but not limited to:",
        "• AI Consulting and Implementation",
        "• Agentic AI and Generative AI Solutions",
        "• Machine Learning Development",
        "• Custom Software Development",
        "• UI/UX Design Services",
        "• Web and Mobile Application Development",
        "• Branding and Digital Marketing",
        "Service specifications, features, and availability may change without notice."
      ]
    },
    {
      id: "use",
      title: "3. Acceptable Use Policy",
      icon: <Shield className="w-5 h-5" />,
      content: [
        "You agree to use our services only for lawful purposes and in accordance with these Terms.",
        "You shall not:",
        "• Use our services to violate any applicable laws or regulations",
        "• Attempt to gain unauthorized access to our systems or networks",
        "• Interfere with or disrupt the integrity or performance of our services",
        "• Use our services to transmit malicious code or harmful content",
        "• Reverse engineer, decompile, or disassemble our software or AI models",
        "• Use our services to infringe upon intellectual property rights",
        "• Resell or redistribute our services without explicit written permission"
      ]
    },
    {
      id: "intellectual",
      title: "4. Intellectual Property Rights",
      icon: <Lock className="w-5 h-5" />,
      content: [
        "All content, features, and functionality of our services, including but not limited to text, graphics, logos, AI models, algorithms, and software, are owned by AutoStacks or its licensors.",
        "Our services are protected by copyright, trademark, and other intellectual property laws.",
        "Client Work: Unless otherwise agreed in writing, all deliverables created specifically for clients become the property of the client upon full payment. AutoStacks retains the right to showcase work in portfolios with client permission.",
        "Pre-existing IP: AutoStacks retains all rights to pre-existing intellectual property, methodologies, and general know-how.",
        "You grant AutoStacks a non-exclusive license to use any content you provide for the purpose of delivering our services."
      ]
    },
    {
      id: "data",
      title: "5. Data Protection and Privacy",
      icon: <Lock className="w-5 h-5" />,
      content: [
        "We are committed to protecting your data and privacy in accordance with applicable data protection laws.",
        "Data Collection: We collect and process data as described in our Privacy Policy.",
        "Data Security: We implement industry-standard security measures to protect your data from unauthorized access, disclosure, or destruction.",
        "AI Training: Unless explicitly agreed otherwise, we do not use client-specific data to train our general AI models.",
        "Data Retention: We retain data only as long as necessary to provide our services and comply with legal obligations.",
        "Your rights regarding personal data are outlined in our Privacy Policy."
      ]
    },
    {
      id: "payment",
      title: "6. Payment Terms",
      icon: <Scale className="w-5 h-5" />,
      content: [
        "Pricing: All prices are as quoted in the service agreement or as displayed on our website.",
        "Payment Schedule: Payment terms vary by service type:",
        "• Consulting services: 50% upfront, 50% upon completion",
        "• Development projects: Milestone-based payments as agreed",
        "• Subscription services: Monthly or annual in advance",
        "Late Payments: Late payments may incur interest at 1.5% per month or the maximum rate permitted by law.",
        "Refunds: Refund policies vary by service type and are outlined in individual service agreements.",
        "All fees are exclusive of taxes unless otherwise stated."
      ]
    },
    {
      id: "confidentiality",
      title: "7. Confidentiality",
      icon: <Lock className="w-5 h-5" />,
      content: [
        "Both parties agree to maintain the confidentiality of any proprietary or confidential information disclosed during the course of the business relationship.",
        "Confidential information includes but is not limited to:",
        "• Business strategies and plans",
        "• Technical specifications and source code",
        "• Customer lists and pricing information",
        "• AI models and algorithms",
        "This obligation survives the termination of our business relationship for a period of five (5) years.",
        "Exceptions apply to information that is publicly available, independently developed, or required to be disclosed by law."
      ]
    },
    {
      id: "warranties",
      title: "8. Warranties and Disclaimers",
      icon: <AlertCircle className="w-5 h-5" />,
      content: [
        "Service Warranty: We warrant that our services will be performed in a professional and workmanlike manner consistent with industry standards.",
        "AI Services Disclaimer: AI-generated outputs are provided 'as-is'. While we strive for accuracy, we cannot guarantee that AI outputs will be error-free or suitable for all purposes.",
        "NO IMPLIED WARRANTIES: EXCEPT AS EXPRESSLY STATED, OUR SERVICES ARE PROVIDED 'AS IS' WITHOUT WARRANTIES OF ANY KIND, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.",
        "Third-Party Services: We are not responsible for third-party services or products integrated with our solutions.",
        "Results: We do not guarantee specific business outcomes or results from using our services."
      ]
    },
    {
      id: "liability",
      title: "9. Limitation of Liability",
      icon: <AlertCircle className="w-5 h-5" />,
      content: [
        "TO THE MAXIMUM EXTENT PERMITTED BY LAW:",
        "• AutoStacks' total liability for any claim arising from these terms or our services shall not exceed the amount paid by you for the specific service giving rise to the claim in the 12 months preceding the claim.",
        "• We shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities.",
        "• We are not liable for any damages resulting from:",
        "  - Your use or inability to use our services",
        "  - Unauthorized access to your data or systems",
        "  - Third-party actions or content",
        "  - Force majeure events",
        "Some jurisdictions do not allow limitation of certain damages, so some limitations may not apply to you."
      ]
    },
    {
      id: "indemnification",
      title: "10. Indemnification",
      icon: <Shield className="w-5 h-5" />,
      content: [
        "You agree to indemnify, defend, and hold harmless AutoStacks, its affiliates, officers, directors, employees, and agents from any claims, damages, losses, or expenses (including reasonable attorneys' fees) arising from:",
        "• Your violation of these Terms",
        "• Your use or misuse of our services",
        "• Your violation of any third-party rights",
        "• Content you provide or transmit through our services",
        "• Your violation of applicable laws or regulations"
      ]
    },
    {
      id: "termination",
      title: "11. Termination",
      icon: <AlertCircle className="w-5 h-5" />,
      content: [
        "Either party may terminate the service agreement:",
        "• For convenience with 30 days written notice",
        "• Immediately for material breach that remains uncured after 15 days written notice",
        "• Immediately if the other party becomes insolvent or bankrupt",
        "Upon termination:",
        "• All outstanding fees become immediately due",
        "• Each party returns or destroys the other's confidential information",
        "• AutoStacks will provide reasonable assistance for data migration (fees may apply)",
        "• Licenses to use our services terminate immediately",
        "Provisions that by their nature should survive termination will remain in effect."
      ]
    },
    {
      id: "governing",
      title: "12. Governing Law and Dispute Resolution",
      icon: <Scale className="w-5 h-5" />,
      content: [
        "These Terms are governed by the laws of Nepal, without regard to conflict of law principles.",
        "Dispute Resolution Process:",
        "1. Good Faith Negotiation: Parties will first attempt to resolve disputes through good faith negotiation",
        "2. Mediation: If negotiation fails, disputes will be submitted to mediation in Biratnagar, Nepal",
        "3. Arbitration: If mediation fails, disputes will be resolved through binding arbitration under the Nepal Arbitration Act",
        "Each party waives any right to jury trial.",
        "Small claims court actions and injunctive relief for intellectual property violations are excluded from this dispute resolution process."
      ]
    },
    {
      id: "general",
      title: "13. General Provisions",
      icon: <FileText className="w-5 h-5" />,
      content: [
        "Entire Agreement: These Terms, along with any service agreements and our Privacy Policy, constitute the entire agreement between you and AutoStacks.",
        "Severability: If any provision is found unenforceable, the remaining provisions will continue in effect.",
        "No Waiver: Failure to enforce any provision does not constitute a waiver of that provision.",
        "Assignment: You may not assign your rights without our written consent. We may assign our rights to any successor or affiliate.",
        "Force Majeure: Neither party is liable for delays or failures due to causes beyond reasonable control.",
        "Notices: Legal notices should be sent to support@autostacks.com or our registered address.",
        "Relationship: Nothing in these Terms creates a partnership, joint venture, or agency relationship."
      ]
    },
    {
      id: "contact",
      title: "14. Contact Information",
      icon: <Mail className="w-5 h-5" />,
      content: [
        "For questions about these Terms and Conditions, please contact us:",
        "",
        "AutoStacks",
        "Biratnagar, Nepal",
        "Email: support@autostacks.com",
        "Phone: +977 9824360882 | +977 9819362457",
        "",
        "Business Hours: Sunday - Friday, 9:00 AM - 6:00 PM NPT",
        "Support Response Time: Within 24-48 business hours"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-primary/5 to-background border-b border-border">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Scale className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Terms and Conditions
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Please read these terms carefully before using AutoStacks' services. 
                Your use of our services constitutes acceptance of these terms.
              </p>
              <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Effective: {effectiveDate}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Last Updated: {lastUpdated}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <section className="py-8 px-4 border-b border-border sticky top-32 bg-background/95 backdrop-blur-sm z-10">
          <div className="max-w-4xl mx-auto">
            <nav className="flex flex-wrap gap-2">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="px-3 py-1.5 text-sm rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {section.title.split('.')[1].trim()}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {/* Introduction */}
              <div className="mb-12 p-6 bg-muted/30 rounded-lg border border-border">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-primary" />
                  Important Notice
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms and Conditions ("Terms") govern your use of AutoStacks' website, 
                  AI solutions, and all related services. By accessing or using our services, 
                  you acknowledge that you have read, understood, and agree to be bound by these Terms. 
                  If you do not agree with any part of these Terms, you must not use our services.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-12">
                {sections.map((section) => (
                  <div
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-24"
                  >
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3 text-foreground">
                      {section.icon}
                      {section.title}
                    </h2>
                    <div className="space-y-3 text-muted-foreground">
                      {section.content.map((paragraph, index) => (
                        <p key={index} className="leading-relaxed whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Acknowledgment Section */}
              <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Acknowledgment and Acceptance
                </h3>
                <p className="text-muted-foreground mb-4">
                  By using AutoStacks' services, you acknowledge that:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You have read and understood these Terms and Conditions in their entirety</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You agree to be legally bound by these Terms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You have the legal capacity to enter into this agreement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You will comply with all applicable laws and regulations</span>
                  </li>
                </ul>
              </div>

              {/* Version History */}
              <div className="mt-12 p-6 bg-muted/30 rounded-lg border border-border">
                <h3 className="text-lg font-semibold mb-3 text-foreground">
                  Document Version History
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Version 1.0 - {effectiveDate}: Initial Terms and Conditions published</p>
                  <p className="italic">
                    We recommend reviewing these Terms periodically for any changes. 
                    Material changes will be notified via email or prominent notice on our website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
