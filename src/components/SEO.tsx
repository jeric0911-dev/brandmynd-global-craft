import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  keywords?: string;
  noIndex?: boolean;
  structuredData?: object;
}

const BASE_URL = "https://brandmynd-global-craft.lovable.app";
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;

const SEO = ({
  title = "BrandMynd | Global Brand Strategy & Integrated Marketing",
  description = "BrandMynd partners with leading and emerging brands to compete globally. Strategy first. Integrated execution. Real impact.",
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  keywords = "brand strategy, marketing agency, brand creation, digital marketing, corporate events, experiential marketing, film production, exhibitions",
  noIndex = false,
  structuredData,
}: SEOProps) => {
  const fullTitle = title.includes("BrandMynd") ? title : `${title} | BrandMynd`;
  const canonicalUrl = canonical ? `${BASE_URL}${canonical}` : undefined;

  // Default Organization structured data
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BrandMynd",
    url: BASE_URL,
    logo: `${BASE_URL}/og-image.png`,
    description: "Global Brand Strategy & Integrated Marketing Agency",
    sameAs: [
      "https://www.linkedin.com/company/brandmynd",
      "https://twitter.com/brandmynd",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+966-XXX-XXXX",
      contactType: "customer service",
      availableLanguage: ["English", "Arabic"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="BrandMynd" />
      
      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      
      {/* Canonical */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="BrandMynd" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@brandmynd" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
