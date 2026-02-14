import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, Eye, Database, Lock, Users, Globe, Mail, Calendar, AlertCircle, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  const lastUpdated = "January 1, 2025";
  const effectiveDate = "January 1, 2025";

  const sections = [
    {
      id: "introduction",
      title: "1. Introduction",
      icon: <FileText className="w-5 h-5" />,
      content: [
        "AutoStacks (\"we,\" \"our,\" or \"us\") is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.",
        "This policy applies to all information collected through our website (autostacks.com), our AI solutions, digital services, and any related services, sales, marketing, or events.",
        "By using our services, you consent to the data practices described in this policy. If you do not agree with our policies and practices, please do not use our services."
      ]
    },
    {
      id: "information-collection",
      title: "2. Information We Collect",
      icon: <Database className="w-5 h-5" />,
      content: [
        "We collect information you provide directly to us, such as:",
        "• Personal Information: Name, email address, phone number, company name, job title",
        "• Account Data: Username, password, account preferences",
        "• Payment Information: Billing address, payment method details (processed securely through third-party payment processors)",
        "• Communication Data: Messages, feedback, support requests, and other communications",
        "• Project Information: Requirements, specifications, and materials you provide for our services",
        "",
        "Information collected automatically:",
        "• Device Information: IP address, browser type, operating system, device identifiers",
        "• Usage Data: Pages visited, features used, time spent on pages, click patterns",
        "• Location Data: Approximate geographic location based on IP address",
        "• Cookies and Tracking: Information collected through cookies, pixels, and similar technologies"
      ]
    },
    {
      id: "use-information",
      title: "3. How We Use Your Information",
      icon: <Eye className="w-5 h-5" />,
      content: [
        "We use the information we collect to:",
        "• Provide and maintain our services",
        "• Process transactions and send related information",
        "• Respond to your comments, questions, and customer service requests",
        "• Send you technical notices, updates, security alerts, and support messages",
        "• Communicate about products, services, offers, and events",
        "• Monitor and analyze trends, usage, and activities",
        "• Detect, investigate, and prevent fraudulent transactions and abuse",
        "• Personalize and improve your experience",
        "• Develop new products, services, and features",
        "• Comply with legal obligations and enforce our terms",
        "",
        "For AI Services specifically:",
        "• Train and improve our AI models (using anonymized and aggregated data only)",
        "• Provide customized AI solutions based on your requirements",
        "• Ensure quality and accuracy of AI-generated outputs"
      ]
    },
    {
      id: "sharing-information",
      title: "4. Information Sharing and Disclosure",
      icon: <Users className="w-5 h-5" />,
      content: [
        "We do not sell, trade, or rent your personal information. We may share your information in the following situations:",
        "",
        "With Service Providers:",
        "• Third-party vendors who perform services on our behalf (hosting, analytics, payment processing)",
        "• Professional advisors (lawyers, accountants, consultants)",
        "",
        "For Business Transfers:",
        "• In connection with any merger, sale of company assets, financing, or acquisition",
        "",
        "For Legal Purposes:",
        "• To comply with legal obligations, court orders, or government requests",
        "• To protect our rights, privacy, safety, or property",
        "• To investigate and prevent fraud or illegal activities",
        "",
        "With Your Consent:",
        "• When you explicitly agree to share your information",
        "• For testimonials or case studies (with your permission)"
      ]
    },
    {
      id: "data-security",
      title: "5. Data Security",
      icon: <Lock className="w-5 h-5" />,
      content: [
        "We implement appropriate technical and organizational security measures to protect your personal information, including:",
        "• Encryption of data in transit and at rest",
        "• Regular security assessments and audits",
        "• Access controls and authentication mechanisms",
        "• Employee training on data protection",
        "• Incident response procedures",
        "• Regular backups and disaster recovery plans",
        "",
        "However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your personal information, we cannot guarantee absolute security.",
        "",
        "You are responsible for maintaining the confidentiality of your account credentials and for any activities that occur under your account."
      ]
    },
    {
      id: "data-retention",
      title: "6. Data Retention",
      icon: <Database className="w-5 h-5" />,
      content: [
        "We retain your personal information for as long as necessary to:",
        "• Provide you with our services",
        "• Comply with legal obligations",
        "• Resolve disputes and enforce agreements",
        "• Maintain business records for analysis and/or audit purposes",
        "",
        "When we no longer need your personal information, we will securely delete or anonymize it. Specific retention periods:",
        "• Account information: Retained while account is active plus 3 years",
        "• Transaction records: 7 years for tax and accounting purposes",
        "• Marketing communications: Until you opt-out plus 2 years",
        "• Support tickets: 3 years from resolution",
        "• AI training data: Anonymized and retained indefinitely"
      ]
    },
    {
      id: "your-rights",
      title: "7. Your Rights and Choices",
      icon: <Shield className="w-5 h-5" />,
      content: [
        "You have the following rights regarding your personal information:",
        "",
        "Access and Portability:",
        "• Request access to your personal information",
        "• Receive your data in a structured, machine-readable format",
        "",
        "Correction and Deletion:",
        "• Update or correct inaccurate information",
        "• Request deletion of your personal information (subject to legal requirements)",
        "",
        "Opt-Out Rights:",
        "• Unsubscribe from marketing communications",
        "• Disable cookies through your browser settings",
        "• Opt-out of analytics and advertising tracking",
        "",
        "Additional Rights:",
        "• Object to processing of your personal information",
        "• Request restriction of processing",
        "• Withdraw consent where processing is based on consent",
        "",
        "To exercise these rights, contact us at privacy@autostacks.com"
      ]
    },
    {
      id: "cookies",
      title: "8. Cookies and Tracking Technologies",
      icon: <Globe className="w-5 h-5" />,
      content: [
        "We use cookies and similar tracking technologies to:",
        "• Maintain your session and authentication",
        "• Remember your preferences and settings",
        "• Analyze site traffic and usage patterns",
        "• Personalize content and advertisements",
        "• Detect and prevent fraud",
        "",
        "Types of cookies we use:",
        "• Essential Cookies: Required for website functionality",
        "• Performance Cookies: Help us understand how visitors use our site",
        "• Functional Cookies: Remember your choices and preferences",
        "• Marketing Cookies: Track advertising effectiveness",
        "",
        "You can control cookies through your browser settings. Note that disabling cookies may affect website functionality.",
        "For more details, see our Cookie Policy."
      ]
    },
    {
      id: "third-party",
      title: "9. Third-Party Services",
      icon: <Globe className="w-5 h-5" />,
      content: [
        "Our services may contain links to third-party websites and services. We are not responsible for the privacy practices of these third parties.",
        "",
        "Third-party services we use include:",
        "• Google Analytics for website analytics",
        "• Stripe/PayPal for payment processing",
        "• AWS/Google Cloud for hosting and storage",
        "• SendGrid/Mailchimp for email services",
        "• Intercom/Zendesk for customer support",
        "",
        "These services have their own privacy policies, and we encourage you to review them.",
        "",
        "We may also integrate with your third-party accounts (like Google, Microsoft) with your permission to provide our services."
      ]
    },
    {
      id: "children",
      title: "10. Children's Privacy",
      icon: <Users className="w-5 h-5" />,
      content: [
        "Our services are not intended for children under 16 years of age. We do not knowingly collect personal information from children under 16.",
        "",
        "If we learn that we have collected personal information from a child under 16, we will take steps to delete such information promptly.",
        "",
        "If you believe we have collected information from a child under 16, please contact us immediately at privacy@autostacks.com"
      ]
    },
    {
      id: "international",
      title: "11. International Data Transfers",
      icon: <Globe className="w-5 h-5" />,
      content: [
        "Your information may be transferred to and processed in countries other than your country of residence, including Nepal where our headquarters are located.",
        "",
        "These countries may have different data protection laws than your country. By using our services, you consent to the transfer of your information to these countries.",
        "",
        "We take appropriate safeguards to ensure your information remains protected in accordance with this Privacy Policy, including:",
        "• Standard contractual clauses",
        "• Data processing agreements",
        "• Appropriate security measures"
      ]
    },
    {
      id: "changes",
      title: "12. Changes to This Policy",
      icon: <AlertCircle className="w-5 h-5" />,
      content: [
        "We may update this Privacy Policy from time to time to reflect changes in our practices or for legal, operational, or regulatory reasons.",
        "",
        "We will notify you of any material changes by:",
        "• Posting the new Privacy Policy on this page",
        "• Updating the \"Last Updated\" date",
        "• Sending you an email notification (for significant changes)",
        "",
        "Your continued use of our services after changes indicates acceptance of the updated policy.",
        "",
        "We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information."
      ]
    },
    {
      id: "contact",
      title: "13. Contact Us",
      icon: <Mail className="w-5 h-5" />,
      content: [
        "If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
        "",
        "AutoStacks Privacy Team",
        "Email: privacy@autostacks.com",
        "General: support@autostacks.com",
        "Phone: +977 9824360882 | +977 9819362457",
        "Address: Biratnagar, Nepal",
        "",
        "Data Protection Officer:",
        "Email: dpo@autostacks.com",
        "",
        "We aim to respond to all privacy-related inquiries within 48 business hours."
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
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Privacy Policy
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Your privacy is important to us. This policy explains how we collect, use, and protect your information.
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

        {/* Privacy Content */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {/* GDPR Notice */}
              <div className="mb-12 p-6 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2 text-blue-900 dark:text-blue-100">
                  <Shield className="w-5 h-5" />
                  Your Privacy Matters
                </h2>
                <p className="text-blue-800 dark:text-blue-200 leading-relaxed">
                  We are committed to protecting your privacy and complying with applicable data protection laws. 
                  This policy provides transparent information about our data practices and your rights.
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

              {/* Privacy Commitment */}
              <div className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Our Privacy Commitment
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>We will never sell your personal information to third parties</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>We use industry-standard security measures to protect your data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You have control over your personal information and can request changes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>We are transparent about our data collection and use practices</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
