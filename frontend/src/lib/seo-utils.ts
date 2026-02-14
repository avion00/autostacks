export const generateBreadcrumbSchema = (items: { name: string; url: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `https://autostacks.com${item.url}`
    }))
  };
};

export const generateServiceSchema = (service: {
  name: string;
  description: string;
  url: string;
}) => {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.description,
    "provider": {
      "@type": "Organization",
      "name": "AutoStacks",
      "url": "https://autostacks.com"
    },
    "areaServed": "Worldwide",
    "url": `https://autostacks.com${service.url}`
  };
};

export const generateWebsiteSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "AutoStacks",
    "url": "https://autostacks.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://autostacks.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };
};

export const generateOrganizationSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AutoStacks",
    "url": "https://autostacks.com",
    "logo": "https://autostacks.com/logo.png",
    "description": "Leading provider of AI solutions, chatbot development, web & mobile app development, and digital transformation services.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Biratnagar",
      "addressCountry": "NP"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+977-9824360882",
        "contactType": "customer service"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/autostacks",
      "https://www.linkedin.com/company/autostacks",
      "https://twitter.com/autostacks"
    ]
  };
};
