import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  authorImage?: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
  featured?: boolean;
  keywords: string;
  content?: string;
}

// Blog categories aligned with your services for SEO
export const blogCategories = [
  { 
    slug: "ai-chatbots", 
    name: "AI & Chatbots",
    description: "Latest insights on AI chatbot development, WhatsApp bots, and automation",
    keywords: "AI chatbots, WhatsApp bots, chatbot development, automation"
  },
  { 
    slug: "web-development", 
    name: "Web Development",
    description: "React, Next.js, Django, and modern web development tutorials",
    keywords: "web development, React, Next.js, Django, JavaScript"
  },
  { 
    slug: "mobile-development", 
    name: "Mobile Development",
    description: "iOS, Android, React Native, and Flutter development guides",
    keywords: "mobile app development, iOS, Android, React Native, Flutter"
  },
  { 
    slug: "wordpress", 
    name: "WordPress",
    description: "WordPress development, plugins, and optimization tips",
    keywords: "WordPress development, WordPress plugins, WordPress SEO"
  },
  { 
    slug: "ui-ux-design", 
    name: "UI/UX Design",
    description: "Design trends, UI/UX best practices, and case studies",
    keywords: "UI design, UX design, web design, mobile design"
  },
  { 
    slug: "ecommerce", 
    name: "E-commerce",
    description: "Shopify, WooCommerce, and e-commerce optimization strategies",
    keywords: "Shopify development, WooCommerce, e-commerce, online store"
  },
  { 
    slug: "seo-marketing", 
    name: "SEO & Marketing",
    description: "SEO tips, digital marketing strategies, and growth hacking",
    keywords: "SEO, search engine optimization, digital marketing, social media"
  },
  { 
    slug: "business-strategy", 
    name: "Business Strategy",
    description: "Digital transformation, consulting insights, and business growth",
    keywords: "business strategy, digital transformation, consulting, growth"
  },
  { 
    slug: "tutorials", 
    name: "Tutorials",
    description: "Step-by-step guides and how-to articles",
    keywords: "tutorials, how-to, guides, programming tutorials"
  },
  { 
    slug: "case-studies", 
    name: "Case Studies",
    description: "Client success stories and project showcases",
    keywords: "case studies, success stories, portfolio, client projects"
  }
];

// Sample blog posts for immediate SEO benefit
export const sampleBlogPosts: BlogPost[] = [
  {
    slug: "how-to-build-whatsapp-chatbot-2025",
    title: "How to Build a WhatsApp Chatbot in 2025: Complete Guide",
    description: "Learn how to create a WhatsApp chatbot using the WhatsApp Business API, Node.js, and AI. Step-by-step tutorial with code examples.",
    date: "2025-01-29",
    author: "AutoStacks Team",
    category: "ai-chatbots",
    tags: ["WhatsApp", "Chatbot", "AI", "Node.js", "Tutorial"],
    image: "/assets/blog/blog-chatbot.webp",
    readTime: "12 min read",
    featured: true,
    keywords: "WhatsApp chatbot development, WhatsApp Business API, chatbot tutorial, Node.js WhatsApp bot"
  },
  {
    slug: "react-vs-nextjs-2025-comparison",
    title: "React vs Next.js in 2025: Which Framework Should You Choose?",
    description: "Comprehensive comparison of React and Next.js for web development. Performance, SEO, features, and use cases explained.",
    date: "2025-01-28",
    author: "AutoStacks Team",
    category: "web-development",
    tags: ["React", "Next.js", "JavaScript", "Web Development"],
    image: "/assets/blog/web-dev-hero.webp",
    readTime: "10 min read",
    featured: true,
    keywords: "React vs Next.js, React development, Next.js framework, web development 2025"
  },
  {
    slug: "mobile-app-development-cost-guide-2025",
    title: "Mobile App Development Cost in 2025: Complete Pricing Guide",
    description: "Detailed breakdown of iOS and Android app development costs. Factors affecting pricing and how to budget your mobile app project.",
    date: "2025-01-27",
    author: "AutoStacks Team",
    category: "mobile-development",
    tags: ["Mobile Development", "iOS", "Android", "Cost Guide"],
    image: "/assets/tech-company.jpg",
    readTime: "15 min read",
    keywords: "mobile app development cost, iOS app cost, Android app cost, app development pricing"
  },
  {
    slug: "wordpress-plugin-development-tutorial",
    title: "WordPress Plugin Development: Build Your First Plugin",
    description: "Complete guide to WordPress plugin development. Learn hooks, filters, and best practices for creating custom WordPress plugins.",
    date: "2025-01-26",
    author: "AutoStacks Team",
    category: "wordpress",
    tags: ["WordPress", "Plugin Development", "PHP", "Tutorial"],
    image: "/assets/blog-discussion.jpg",
    readTime: "20 min read",
    keywords: "WordPress plugin development, custom WordPress plugin, WordPress hooks, WordPress tutorial"
  },
  {
    slug: "ui-ux-design-trends-2025",
    title: "Top UI/UX Design Trends for 2025: What's Next in Design",
    description: "Explore the latest UI/UX design trends shaping 2025. From AI-driven design to immersive experiences and accessibility.",
    date: "2025-01-25",
    author: "AutoStacks Team",
    category: "ui-ux-design",
    tags: ["UI Design", "UX Design", "Design Trends", "2025"],
    image: "/assets/healthcare.jpg",
    readTime: "8 min read",
    featured: true,
    keywords: "UI/UX design trends 2025, web design trends, mobile design trends, UX trends"
  },
  {
    slug: "shopify-vs-woocommerce-comparison",
    title: "Shopify vs WooCommerce: Which E-commerce Platform is Best?",
    description: "In-depth comparison of Shopify and WooCommerce. Features, pricing, customization, and which platform suits your business.",
    date: "2025-01-24",
    author: "AutoStacks Team",
    category: "ecommerce",
    tags: ["Shopify", "WooCommerce", "E-commerce", "Comparison"],
    image: "/assets/insurence.jpg",
    readTime: "14 min read",
    keywords: "Shopify vs WooCommerce, e-commerce platform comparison, online store platform"
  },
  {
    slug: "seo-checklist-2025-complete-guide",
    title: "SEO Checklist 2025: 50+ Steps to Rank #1 on Google",
    description: "Ultimate SEO checklist for 2025. Technical SEO, on-page optimization, content strategy, and link building tactics that work.",
    date: "2025-01-23",
    author: "AutoStacks Team",
    category: "seo-marketing",
    tags: ["SEO", "Google Ranking", "Digital Marketing", "Checklist"],
    image: "/assets/blog/from-data-to-insight.webp",
    readTime: "25 min read",
    featured: true,
    keywords: "SEO checklist 2025, Google ranking factors, SEO optimization, search engine optimization"
  },
  {
    slug: "ai-integration-business-automation",
    title: "AI Integration for Business: Automate Your Workflow in 2025",
    description: "How to integrate AI into your business processes. OpenAI, Claude, and custom AI solutions for automation and efficiency.",
    date: "2025-01-22",
    author: "AutoStacks Team",
    category: "business-strategy",
    tags: ["AI Integration", "Business Automation", "OpenAI", "Digital Transformation"],
    image: "/assets/blog/machine-learn.png",
    readTime: "18 min read",
    keywords: "AI business integration, business automation, OpenAI integration, workflow automation"
  },
  {
    slug: "django-rest-api-tutorial",
    title: "Building REST APIs with Django: Complete Tutorial",
    description: "Step-by-step guide to building RESTful APIs with Django REST Framework. Authentication, serialization, and deployment.",
    date: "2025-01-21",
    author: "AutoStacks Team",
    category: "tutorials",
    tags: ["Django", "REST API", "Python", "Backend Development"],
    image: "/assets/menufacturing.jpg",
    readTime: "22 min read",
    keywords: "Django REST API, Django REST Framework tutorial, Python API development"
  },
  {
    slug: "crm-development-case-study",
    title: "Case Study: Custom CRM Development for 500+ Users",
    description: "How we built a custom CRM system handling 500+ concurrent users. Architecture, challenges, and solutions explained.",
    date: "2025-01-20",
    author: "AutoStacks Team",
    category: "case-studies",
    tags: ["CRM", "Case Study", "Enterprise Software", "Success Story"],
    image: "/assets/realestate.jpg",
    readTime: "16 min read",
    keywords: "CRM development case study, custom CRM, enterprise software development"
  }
];

// Generate blog post URL
export function getBlogUrl(slug: string): string {
  return `/blog/${slug}`;
}

// Get related posts based on category and tags
export function getRelatedPosts(currentPost: BlogPost, allPosts: BlogPost[], limit: number = 3): BlogPost[] {
  return allPosts
    .filter(post => 
      post.slug !== currentPost.slug && 
      (post.category === currentPost.category || 
       post.tags.some(tag => currentPost.tags.includes(tag)))
    )
    .slice(0, limit);
}

// Format date for display
export function formatBlogDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}
