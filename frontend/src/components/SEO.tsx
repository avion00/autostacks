import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  canonicalUrl?: string;
  noindex?: boolean;
  structuredData?: object;
}

const SEO = ({
  title = "AutoStacks - AI Solutions & Digital Transformation Services",
  description = "Transform your business with cutting-edge AI solutions, machine learning, and digital services. AutoStacks provides AI consulting, custom development, UI/UX design, and enterprise solutions.",
  keywords = "AI solutions, machine learning, digital transformation, AI consulting, generative AI, agentic AI, custom software development, UI/UX design, web development, app development, Nepal tech company, Biratnagar",
  image = "https://autostacks.com/og-image.png",
  url = "https://autostacks.com",
  type = "website",
  author = "AutoStacks",
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  canonicalUrl,
  noindex = false,
  structuredData
}: SEOProps) => {
  const siteTitle = title.includes('AutoStacks') ? title : `${title} | AutoStacks`;
  const fullUrl = url.startsWith('http') ? url : `https://autostacks.com${url}`;
  const imageUrl = image.startsWith('http') ? image : `https://autostacks.com${image}`;
  const canonical = canonicalUrl || fullUrl;

  // Default organization structured data
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AutoStacks",
    "alternateName": "AutoStacks Tech",
    "url": "https://autostacks.com",
    "logo": "https://autostacks.com/logo.png",
    "description": "AutoStacks is a leading technology company specializing in AI solutions, machine learning, and digital transformation services.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Biratnagar",
      "addressCountry": "NP"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+977-9824360882",
        "contactType": "customer service",
        "areaServed": "NP",
        "availableLanguage": ["en", "ne"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+977-9819362457",
        "contactType": "sales",
        "areaServed": "NP",
        "availableLanguage": ["en", "ne"]
      }
    ],
    "sameAs": [
      "https://www.facebook.com/autostacks",
      "https://www.linkedin.com/company/autostacks",
      "https://twitter.com/autostacks",
      "https://www.youtube.com/@autostacks"
    ],
    "founder": {
      "@type": "Person",
      "name": "AutoStacks Team"
    },
    "foundingDate": "2024",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "127"
    }
  };

  const finalStructuredData = structuredData || defaultStructuredData;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{siteTitle}</title>
      <meta name="title" content={siteTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical} />
      
      {/* Robots Meta Tag */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="AutoStacks" />
      <meta property="og:locale" content="en_US" />
      
      {/* Article specific Open Graph tags */}
      {type === 'article' && (
        <>
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {author && <meta property="article:author" content={author} />}
          {section && <meta property="article:section" content={section} />}
          {tags.map((tag, index) => (
            <meta key={index} property="article:tag" content={tag} />
          ))}
        </>
      )}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:site" content="@autostacks" />
      <meta name="twitter:creator" content="@autostacks" />
      
      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#141414" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* Language and Region */}
      <meta httpEquiv="content-language" content="en-US" />
      <meta name="geo.region" content="NP" />
      <meta name="geo.placename" content="Biratnagar" />
      
      {/* Structured Data / JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>
      
      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      
      {/* Favicon variations */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
    </Helmet>
  );
};

export default SEO;
