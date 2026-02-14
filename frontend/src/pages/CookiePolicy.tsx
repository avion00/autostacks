import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Cookie, Shield, Settings, Globe, Info, AlertCircle, Calendar, Mail, ToggleLeft } from 'lucide-react';

const CookiePolicy = () => {
  const lastUpdated = "January 1, 2025";
  const effectiveDate = "January 1, 2025";

  const cookieTypes = [
    {
      name: "Essential Cookies",
      icon: <Shield className="w-5 h-5 text-green-600" />,
      required: true,
      description: "These cookies are necessary for the website to function properly and cannot be disabled.",
      examples: [
        "Session cookies for user authentication",
        "Security cookies for fraud prevention",
        "Load balancing cookies for server optimization",
        "User preference cookies for language and region settings"
      ],
      duration: "Session to 1 year"
    },
    {
      name: "Performance Cookies",
      icon: <Settings className="w-5 h-5 text-blue-600" />,
      required: false,
      description: "These cookies help us understand how visitors interact with our website to improve performance.",
      examples: [
        "Google Analytics for traffic analysis",
        "Hotjar for heatmap and user behavior analysis",
        "Page load time tracking",
        "Error reporting and debugging cookies"
      ],
      duration: "30 days to 2 years"
    },
    {
      name: "Functional Cookies",
      icon: <ToggleLeft className="w-5 h-5 text-purple-600" />,
      required: false,
      description: "These cookies enable enhanced functionality and personalization.",
      examples: [
        "Chat widget preferences",
        "Form autofill data",
        "Video player settings",
        "Social media sharing preferences"
      ],
      duration: "30 days to 1 year"
    },
    {
      name: "Marketing Cookies",
      icon: <Globe className="w-5 h-5 text-orange-600" />,
      required: false,
      description: "These cookies track your online activity to help advertisers deliver more relevant advertising.",
      examples: [
        "Facebook Pixel for ad targeting",
        "Google Ads conversion tracking",
        "LinkedIn Insight Tag",
        "Retargeting and remarketing cookies"
      ],
      duration: "90 days to 2 years"
    }
  ];

  const sections = [
    {
      id: "what-are-cookies",
      title: "1. What Are Cookies?",
      content: [
        "Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when you visit our website. They help us recognize your device and remember information about your visit.",
        "Cookies can be \"session cookies\" (deleted when you close your browser) or \"persistent cookies\" (remain on your device for a set period or until you delete them).",
        "We also use similar technologies like pixels, web beacons, and local storage, which function similarly to cookies."
      ]
    },
    {
      id: "why-use-cookies",
      title: "2. Why We Use Cookies",
      content: [
        "We use cookies and similar technologies to:",
        "• Ensure our website functions properly",
        "• Remember your preferences and settings",
        "• Understand how you use our website",
        "• Improve your user experience",
        "• Deliver personalized content and advertisements",
        "• Analyze website traffic and performance",
        "• Detect and prevent fraud",
        "• Comply with legal obligations"
      ]
    },
    {
      id: "third-party-cookies",
      title: "3. Third-Party Cookies",
      content: [
        "Some cookies on our website are placed by third-party services that appear on our pages. We do not control these third-party cookies, and they are governed by the respective third party's privacy policy.",
        "",
        "Third-party services we use include:",
        "• Google Analytics - Website analytics",
        "• Google Tag Manager - Tag management",
        "• Facebook - Social media integration and advertising",
        "• LinkedIn - Professional networking and advertising",
        "• YouTube - Video content",
        "• Stripe - Payment processing",
        "• Intercom - Customer support chat"
      ]
    },
    {
      id: "cookie-management",
      title: "4. Managing Your Cookie Preferences",
      content: [
        "You have several options for managing cookies:",
        "",
        "Browser Settings:",
        "You can configure your browser to:",
        "• Accept all cookies",
        "• Reject all cookies",
        "• Notify you when a cookie is set",
        "• Delete cookies after closing your browser",
        "",
        "Browser-specific instructions:",
        "• Chrome: Settings > Privacy and security > Cookies",
        "• Firefox: Settings > Privacy & Security > Cookies",
        "• Safari: Preferences > Privacy > Cookies",
        "• Edge: Settings > Privacy, search, and services > Cookies",
        "",
        "Cookie Consent Tool:",
        "When you first visit our website, you'll see a cookie consent banner where you can accept or customize your cookie preferences.",
        "",
        "Opt-Out Links:",
        "• Google Analytics: tools.google.com/dlpage/gaoptout",
        "• Facebook: facebook.com/settings/ads",
        "• LinkedIn: linkedin.com/psettings/advertising"
      ]
    },
    {
      id: "impact-of-disabling",
      title: "5. Impact of Disabling Cookies",
      content: [
        "If you choose to disable cookies, please note that:",
        "• Some features of our website may not function properly",
        "• You may not be able to access certain areas of the website",
        "• Your user experience may be degraded",
        "• You may need to re-enter information each time you visit",
        "• Personalization features will be limited",
        "",
        "Essential cookies cannot be disabled as they are necessary for the website to function."
      ]
    },
    {
      id: "data-retention",
      title: "6. Cookie Data Retention",
      content: [
        "Different cookies have different retention periods:",
        "• Session cookies: Deleted when you close your browser",
        "• Persistent cookies: Retained for the period specified in the cookie",
        "• Analytics cookies: Typically 2 years",
        "• Marketing cookies: Typically 90 days to 2 years",
        "",
        "You can delete cookies at any time through your browser settings. Note that deleting cookies may impact your experience on our website."
      ]
    },
    {
      id: "updates",
      title: "7. Updates to This Policy",
      content: [
        "We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons.",
        "We will notify you of any material changes by updating the date at the top of this policy and, where appropriate, through a notice on our website.",
        "Your continued use of our website after changes indicates acceptance of the updated policy."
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
                <Cookie className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Cookie Policy
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                This policy explains how we use cookies and similar technologies on our website.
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

        {/* Cookie Types Overview */}
        <section className="py-12 px-4 border-b border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Types of Cookies We Use</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {cookieTypes.map((type) => (
                <div
                  key={type.name}
                  className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-3 mb-3">
                    {type.icon}
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground flex items-center gap-2">
                        {type.name}
                        {type.required && (
                          <span className="text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded">
                            Required
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">{type.description}</p>
                    </div>
                  </div>
                  <div className="ml-8">
                    <p className="text-xs font-medium text-muted-foreground mb-2">Examples:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {type.examples.map((example, idx) => (
                        <li key={idx} className="flex items-start gap-1">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted-foreground mt-3">
                      <span className="font-medium">Duration:</span> {type.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Sections */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-gray dark:prose-invert max-w-none">
              {/* Notice Box */}
              <div className="mb-12 p-6 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-900">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 text-amber-900 dark:text-amber-100">
                  <Info className="w-5 h-5" />
                  Important Information
                </h3>
                <p className="text-amber-800 dark:text-amber-200 leading-relaxed">
                  By using our website, you consent to our use of cookies as described in this policy. 
                  You can manage your cookie preferences at any time through your browser settings or our cookie consent tool.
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
                    <h2 className="text-2xl font-bold mb-4 text-foreground">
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

              {/* Contact Section */}
              <div className="mt-12 p-6 bg-muted/30 rounded-lg border border-border">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-foreground">
                  <Mail className="w-5 h-5" />
                  Contact Us About Cookies
                </h3>
                <p className="text-muted-foreground mb-4">
                  If you have questions about our use of cookies or this Cookie Policy, please contact us:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>Email: privacy@autostacks.com</p>
                  <p>Phone: +977 9824360882 | +977 9819362457</p>
                  <p>Address: Biratnagar, Nepal</p>
                </div>
              </div>

              {/* Your Rights */}
              <div className="mt-8 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Your Cookie Rights
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You have the right to accept or reject non-essential cookies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You can change your cookie preferences at any time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You can delete cookies stored on your device</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>You can opt-out of third-party tracking cookies</span>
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

export default CookiePolicy;
