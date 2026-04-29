import { Button } from "@/components/ui/button";
import { TrendingUp, Award, Globe } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import SEO from "@/components/SEO";
import heroImage from "@/assets/brand-creation-hero.png";
import whyMattersImage from "@/assets/brand-why-matters.png";
import logoUmbral from "@/assets/brand-logo-umbral.png";
import logoVia from "@/assets/brand-logo-via.png";
import logoGymrogue from "@/assets/brand-logo-gymrogue.jpg";
import logoSpectre from "@/assets/brand-logo-spectre.png";
import logoOverdope from "@/assets/brand-logo-overdope.png";

const BrandCreation = () => {
  const capabilities = [
    {
      title: "Brand Strategy",
      description: "Market and audience insight, positioning, and naming.",
      icon: TrendingUp
    },
    {
      title: "Identity Systems",
      description: "Logo, typography, color palette, and design language.",
      icon: Award
    },
    {
      title: "Brand Guidelines",
      description: "Complete toolkits for consistent execution.",
      icon: Globe
    },
    {
      title: "Packaging Design",
      description: "Shelf-ready concepts that sell and scale.",
      icon: Award
    }
  ];


  const proofPoints = [
    {
      stat: "+40%",
      description: "brand lift for leading electronics client."
    },
    {
      stat: "10",
      description: "Unified brand systems across markets."
    },
    {
      stat: "Award-winning",
      description: "identity launches across MENA."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Brand Creation Services"
        description="Strategy-driven brand identities that scale across markets. From brand strategy and naming to visual systems and guidelines."
        canonical="/brand-creation"
        keywords="brand creation, brand strategy, brand identity, logo design, visual identity, brand guidelines, naming"
      />
      <div className="relative">
        <Header />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          
          <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
            {/* Breadcrumb */}
            <nav className="text-sm text-white/60 mb-6 font-light">
              <a href="/" className="hover:text-white/80 transition-colors">Home</a>
              <span className="mx-2">→</span>
              <a href="/what-we-do" className="hover:text-white/80 transition-colors">What We Do</a>
              <span className="mx-2">→</span>
              <span className="text-white/90">Brand Creation</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Building brands with{" "}
              <span className="font-medium">clarity and global craft.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              Strategy-driven brand identities that scale across markets and platforms.
            </p>
          </div>
        </section>
      </div>

      <main>
        {/* Why It Matters Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Strong brands start with <span className="font-medium">insight.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We define and design brands that go beyond aesthetics. Using deep market and audience intelligence, we build identities that differentiate, inspire trust, and perform across every touchpoint — from packaging and print to digital and environmental spaces.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Brand strategy and creation process"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Client Logos */}
            <div className="mt-20">
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
                <img src={logoUmbral} alt="Umbral" className="h-16 md:h-20 w-auto object-contain" />
                <img src={logoVia} alt="Via" className="h-12 md:h-16 w-auto object-contain" />
                <img src={logoGymrogue} alt="GymRogue" className="h-14 md:h-18 w-auto object-contain" />
                <img src={logoSpectre} alt="Spectre" className="h-14 md:h-18 w-auto object-contain" />
                <img src={logoOverdope} alt="OverDope" className="h-9 md:h-12 w-auto object-contain" />
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Our Brand Creation <span className="font-medium">Capabilities</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <div 
                    key={index}
                    className="bg-card p-8 rounded-sm hover-lift transition-all"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium mb-3">
                      {capability.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {capability.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* Results & Proof Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Impact that drives <span className="font-medium">growth</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12">
              {proofPoints.map((point, index) => (
                <div 
                  key={index}
                  className="text-center animate-fade-in"
                >
                  <div className="text-5xl md:text-6xl font-light text-primary mb-4">
                    {point.stat}
                  </div>
                  <p className="text-lg text-muted-foreground">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 px-6 bg-primary text-primary-foreground">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-10 leading-tight">
              Let's define and design your next category-defining brand.
            </h2>
            
            <Button 
              size="lg"
              variant="secondary"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-6 text-lg font-medium transition-all"
              onClick={() => window.location.href = '/contact'}
            >
              Book a capabilities call
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default BrandCreation;