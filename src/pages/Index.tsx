import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ClientProof from "@/components/ClientProof";
import WorkShowcase from "@/components/WorkShowcase";
import PositioningPillars from "@/components/PositioningPillars";
import AboutTeaser from "@/components/AboutTeaser";
import ContactForm from "@/components/ContactForm";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO 
        canonical="/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "BrandMynd",
          url: "https://brandmynd-global-craft.lovable.app",
          logo: "https://brandmynd-global-craft.lovable.app/og-image.png",
          description: "Global Brand Strategy & Integrated Marketing Agency partnering with leading and emerging brands to compete globally.",
          sameAs: [
            "https://www.linkedin.com/company/brandmynd",
            "https://twitter.com/brandmynd",
          ],
          contactPoint: {
            "@type": "ContactPoint",
            email: "hello@brandmynd.com",
            contactType: "customer service",
            availableLanguage: ["English", "Arabic"],
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Riyadh",
            addressCountry: "SA",
          },
        }}
      />
      <main>
        <div className="relative">
          <Header />
          <Hero />
        </div>
        <ClientProof />
        <WorkShowcase />
        <PositioningPillars />
        <AboutTeaser />
        <ContactForm />
        <CTABanner />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
