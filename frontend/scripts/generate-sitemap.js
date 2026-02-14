import { writeFileSync } from 'fs';

const routes = [
  '/',
  '/services',
  '/company',
  '/features',
  '/portfolio',
  '/work',
  '/blog',
  '/contact',
  '/industries/manufacturing',
  '/industries/healthcare',
  '/industries/insurance',
  '/industries/real-estate',
  '/build/ai-consulting',
  '/build/agentic-ai',
  '/build/generative-ai',
  '/build/ai-chatbot',
  '/build/ml-development',
  '/services/ui-ux',
  '/services/app-development',
  '/services/web-development',
  '/services/branding',
  '/industries/manufacturing/cad-to-bom-extraction',
  '/industries/manufacturing/visual-inspection',
  '/industries/manufacturing/inventory-management',
  '/industries/manufacturing/ai-quoting-%26-estimation',
  '/industries/manufacturing/p%26id-digitization',
  '/industries/manufacturing/ai-customer-support',
  '/industries/manufacturing/document-search',
  '/industries/manufacturing/quality-control',
  '/industries/healthcare/medical-coding-assistant',
  '/industries/healthcare/claims-triage',
  '/industries/healthcare/patient-faq-agent',
  '/industries/healthcare/care-navigation',
  '/industries/healthcare/document-search',
  '/industries/healthcare/rpa-for-intake',
  '/industries/insurance/fnol-intake',
  '/industries/insurance/claims-summaries',
  '/industries/insurance/policy-qa',
  '/industries/insurance/agent-assist',
  '/industries/insurance/document-ai',
  '/industries/real-estate/lead-qualification',
  '/industries/real-estate/property-doc-search',
  '/industries/real-estate/comps-extractor',
  '/industries/real-estate/scheduling-agent',
  '/services/ui-ux/user-research-%26-personas',
  '/services/ui-ux/wireframing-%26-low-fidelity-mockups',
  '/services/ui-ux/high-fidelity-prototypes-%28figma%29',
  '/services/ui-ux/usability-testing',
  '/services/ui-ux/design-system-%26-handoff',
  '/services/app-development/requirement-analysis',
  '/services/app-development/architecture-%26-ui-integration',
  '/services/app-development/api-development',
  '/services/app-development/testing-%26-debugging',
  '/services/app-development/play-store-%2F-app-store-deployment',
  '/services/web-development/ui-integration-%26-responsiveness',
  '/services/web-development/backend-%26-database-setup',
  '/services/web-development/cms-%2F-admin-panel-creation',
  '/services/web-development/seo-%26-performance-optimization',
  '/services/web-development/deployment-%26-maintenance',
  '/services/branding/logo-design',
  '/services/branding/typography-%26-color-guidelines',
  '/services/branding/brand-voice-development',
  '/services/branding/marketing-collateral-design',
  '/services/branding/social-media-identity',
  '/terms',
  '/privacy',
  '/cookies'
];

const lastmod = new Date().toISOString().split('T')[0];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(route => `  <url>
    <loc>https://autostacks.com${route}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

writeFileSync('public/sitemap.xml', sitemap);
console.log('✓ Sitemap generated successfully at public/sitemap.xml');
