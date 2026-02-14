// Sitemap generation utility for AutoStacks

interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export const generateSitemapXML = (urls: SitemapUrl[]): string => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    ${url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : ''}
    ${url.changefreq ? `<changefreq>${url.changefreq}</changefreq>` : ''}
    ${url.priority !== undefined ? `<priority>${url.priority}</priority>` : ''}
  </url>`).join('\n')}
</urlset>`;
  
  return xml;
};

// Get all routes for sitemap
export const getAllRoutes = (): SitemapUrl[] => {
  const baseUrl = 'https://autostacks.com';
  const currentDate = new Date().toISOString();
  
  const routes: SitemapUrl[] = [
    // Homepage
    { loc: `${baseUrl}/`, lastmod: currentDate, changefreq: 'daily', priority: 1.0 },
    
    // Main pages
    { loc: `${baseUrl}/company`, lastmod: currentDate, changefreq: 'weekly', priority: 0.9 },
    { loc: `${baseUrl}/features`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/portfolio`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/work`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/blog`, lastmod: currentDate, changefreq: 'daily', priority: 0.9 },
    { loc: `${baseUrl}/contact`, lastmod: currentDate, changefreq: 'monthly', priority: 0.8 },
    
    // Industries
    { loc: `${baseUrl}/industries/manufacturing`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/industries/healthcare`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/industries/insurance`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/industries/real-estate`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    
    // Manufacturing solutions
    { loc: `${baseUrl}/industries/manufacturing/cad-to-bom-extraction`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/visual-inspection`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/inventory-management`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/ai-quoting-&-estimation`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/p&id-digitization`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/ai-customer-support`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/document-search`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/manufacturing/quality-control`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    
    // Healthcare solutions
    { loc: `${baseUrl}/industries/healthcare/medical-coding-assistant`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/healthcare/claims-triage`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/healthcare/patient-faq-agent`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/healthcare/care-navigation`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/healthcare/document-search`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/healthcare/rpa-for-intake`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    
    // Insurance solutions
    { loc: `${baseUrl}/industries/insurance/fnol-intake`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/insurance/claims-summaries`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/insurance/policy-qa`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/insurance/agent-assist`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/insurance/document-ai`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    
    // Real Estate solutions
    { loc: `${baseUrl}/industries/real-estate/lead-qualification`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/real-estate/property-doc-search`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/real-estate/comps-extractor`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    { loc: `${baseUrl}/industries/real-estate/scheduling-agent`, lastmod: currentDate, changefreq: 'monthly', priority: 0.7 },
    
    // AI Services
    { loc: `${baseUrl}/build/ai-consulting`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/build/agentic-ai`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/build/generative-ai`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/build/ai-chatbot`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/build/ml-development`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    
    // Digital Services
    { loc: `${baseUrl}/services/ui-ux`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/services/app-development`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/services/web-development`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    { loc: `${baseUrl}/services/branding`, lastmod: currentDate, changefreq: 'weekly', priority: 0.8 },
    
    // Legal pages
    { loc: `${baseUrl}/terms`, lastmod: currentDate, changefreq: 'monthly', priority: 0.5 },
    { loc: `${baseUrl}/privacy`, lastmod: currentDate, changefreq: 'monthly', priority: 0.5 },
    { loc: `${baseUrl}/cookies`, lastmod: currentDate, changefreq: 'monthly', priority: 0.5 },
    { loc: `${baseUrl}/sitemap`, lastmod: currentDate, changefreq: 'monthly', priority: 0.3 },
  ];
  
  return routes;
};

// Generate sitemap index for multiple sitemaps
export const generateSitemapIndex = (sitemaps: string[]): string => {
  const currentDate = new Date().toISOString();
  
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps.map(sitemap => `  <sitemap>
    <loc>${sitemap}</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;
  
  return xml;
};
