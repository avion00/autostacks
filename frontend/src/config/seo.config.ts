// SEO Configuration for AutoStacks

export const seoConfig = {
  defaultTitle: "AutoStacks - AI Solutions & Digital Transformation Services",
  titleTemplate: "%s | AutoStacks",
  defaultDescription: "Transform your business with cutting-edge AI solutions, machine learning, and digital services. AutoStacks provides AI consulting, custom development, UI/UX design, and enterprise solutions.",
  siteUrl: "https://autostacks.com",
  defaultImage: "https://autostacks.com/og-image.png",
  twitterHandle: "@autostacks",
  
  // Company Information
  company: {
    name: "AutoStacks",
    legalName: "AutoStacks Technology Pvt. Ltd.",
    foundingDate: "2024",
    email: "support@autostacks.com",
    phone: ["+977-9824360882", "+977-9819362457"],
    address: {
      street: "",
      city: "Biratnagar",
      region: "Province 1",
      postalCode: "",
      country: "Nepal",
      countryCode: "NP"
    }
  },
  
  // Social Media Links
  social: {
    facebook: "https://www.facebook.com/autostacks",
    twitter: "https://twitter.com/autostacks",
    linkedin: "https://www.linkedin.com/company/autostacks",
    youtube: "https://www.youtube.com/@autostacks",
    instagram: "https://www.instagram.com/autostacks",
    github: "https://github.com/autostacks"
  },
  
  // Page-specific SEO configurations
  pages: {
    home: {
      title: "AutoStacks - Leading AI Solutions & Digital Transformation Company",
      description: "Transform your business with AutoStacks' cutting-edge AI solutions, machine learning, and digital services. We provide AI consulting, custom development, and enterprise solutions.",
      keywords: "AI solutions, machine learning, digital transformation, AI consulting, generative AI, agentic AI"
    },
    about: {
      title: "About AutoStacks - Innovation in AI & Technology",
      description: "Learn about AutoStacks, a leading technology company specializing in AI solutions, machine learning, and digital transformation. Discover our mission, vision, and team.",
      keywords: "about AutoStacks, AI company Nepal, tech company Biratnagar, innovation, technology team"
    },
    services: {
      title: "Our Services - AI, ML, Web & App Development",
      description: "Explore AutoStacks' comprehensive services including AI consulting, machine learning, UI/UX design, web development, app development, and digital transformation solutions.",
      keywords: "AI services, ML development, web development, app development, UI/UX design, digital services"
    },
    contact: {
      title: "Contact AutoStacks - Get in Touch",
      description: "Contact AutoStacks for AI solutions, digital transformation, and technology consulting. Reach out to our team in Biratnagar, Nepal.",
      keywords: "contact AutoStacks, AI consulting contact, Nepal tech company contact"
    },
    blog: {
      title: "Blog - Latest Insights in AI & Technology",
      description: "Read the latest articles, insights, and updates about AI, machine learning, digital transformation, and technology trends from AutoStacks experts.",
      keywords: "AI blog, technology insights, machine learning articles, digital transformation blog"
    },
    industries: {
      manufacturing: {
        title: "Manufacturing AI Solutions - Industry 4.0 Transformation",
        description: "Transform your manufacturing operations with AutoStacks' AI solutions. CAD to BOM extraction, visual inspection, inventory management, and quality control.",
        keywords: "manufacturing AI, Industry 4.0, smart manufacturing, AI quality control, inventory management"
      },
      healthcare: {
        title: "Healthcare AI Solutions - Medical Technology Innovation",
        description: "Revolutionize healthcare with AutoStacks' AI solutions. Medical coding, claims processing, patient care navigation, and document management.",
        keywords: "healthcare AI, medical AI, health tech, medical coding automation, claims processing"
      },
      insurance: {
        title: "Insurance AI Solutions - Digital Insurance Transformation",
        description: "Modernize insurance operations with AutoStacks' AI solutions. FNOL intake, claims processing, policy Q&A, and agent assistance.",
        keywords: "insurance AI, insurtech, claims automation, policy management, insurance technology"
      },
      realEstate: {
        title: "Real Estate AI Solutions - Property Technology Innovation",
        description: "Transform real estate operations with AutoStacks' AI solutions. Lead qualification, property search, market analysis, and scheduling automation.",
        keywords: "real estate AI, proptech, property technology, lead qualification, real estate automation"
      }
    }
  },
  
  // Technical SEO
  technical: {
    canonicalBase: "https://autostacks.com",
    alternateLanguages: [
      { hreflang: "en", href: "https://autostacks.com" },
      { hreflang: "x-default", href: "https://autostacks.com" }
    ],
    verification: {
      google: "", // Add Google Search Console verification code
      bing: "", // Add Bing Webmaster verification code
      yandex: "", // Add Yandex verification code
      pinterest: "" // Add Pinterest verification code
    }
  },
  
  // Rich Snippets / Structured Data Types
  structuredData: {
    organization: true,
    website: true,
    breadcrumbs: true,
    faq: true,
    howTo: false,
    product: false,
    service: true,
    localBusiness: true,
    article: true
  },
  
  // Open Graph defaults
  openGraph: {
    type: "website",
    locale: "en_US",
    site_name: "AutoStacks"
  },
  
  // Twitter Card defaults
  twitter: {
    cardType: "summary_large_image",
    site: "@autostacks",
    creator: "@autostacks"
  }
};

// Keywords for different service categories
export const serviceKeywords = {
  ai: [
    "artificial intelligence",
    "AI solutions",
    "machine learning",
    "deep learning",
    "neural networks",
    "AI consulting",
    "AI implementation",
    "AI strategy"
  ],
  ml: [
    "machine learning",
    "ML models",
    "predictive analytics",
    "data science",
    "ML algorithms",
    "supervised learning",
    "unsupervised learning",
    "reinforcement learning"
  ],
  generativeAI: [
    "generative AI",
    "ChatGPT integration",
    "LLM development",
    "AI content generation",
    "text generation",
    "image generation",
    "AI creativity",
    "GPT solutions"
  ],
  agenticAI: [
    "agentic AI",
    "autonomous agents",
    "AI agents",
    "intelligent automation",
    "decision-making AI",
    "self-learning systems",
    "adaptive AI",
    "cognitive computing"
  ],
  webDev: [
    "web development",
    "responsive design",
    "React development",
    "Next.js",
    "full-stack development",
    "frontend development",
    "backend development",
    "web applications"
  ],
  appDev: [
    "mobile app development",
    "iOS development",
    "Android development",
    "React Native",
    "Flutter",
    "cross-platform apps",
    "native apps",
    "mobile solutions"
  ],
  uiux: [
    "UI/UX design",
    "user interface design",
    "user experience",
    "design thinking",
    "wireframing",
    "prototyping",
    "usability testing",
    "design systems"
  ]
};

// Industry-specific keywords
export const industryKeywords = {
  manufacturing: [
    "smart manufacturing",
    "Industry 4.0",
    "manufacturing AI",
    "production optimization",
    "quality control AI",
    "predictive maintenance",
    "supply chain AI",
    "factory automation"
  ],
  healthcare: [
    "healthcare AI",
    "medical AI",
    "health tech",
    "medical coding",
    "clinical AI",
    "patient care AI",
    "medical imaging AI",
    "healthcare automation"
  ],
  insurance: [
    "insurance AI",
    "insurtech",
    "claims automation",
    "underwriting AI",
    "risk assessment AI",
    "policy management",
    "fraud detection AI",
    "insurance analytics"
  ],
  realEstate: [
    "real estate AI",
    "proptech",
    "property technology",
    "real estate automation",
    "property valuation AI",
    "market analysis AI",
    "lead generation AI",
    "property management AI"
  ]
};

export default seoConfig;
