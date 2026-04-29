import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import heroImage from "@/assets/via-hero.jpg";
import lifestyleImage from "@/assets/via-lifestyle.jpg";
import challengeImage from "@/assets/via-challenge.jpg";
import researchImage from "@/assets/via-research.jpg";
import identityImage from "@/assets/via-identity.jpg";
import packagingImage from "@/assets/via-packaging.jpg";
import digitalImage from "@/assets/via-digital.jpg";
import guidelinesImage from "@/assets/via-guidelines.jpg";
import resultsImage from "@/assets/via-results.jpg";

const ViaProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative">
        <Header />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="VIA home appliances in modern kitchen" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          
          <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
            {/* Breadcrumb */}
            <nav className="text-sm text-white/60 mb-6 font-light">
              <Link to="/" className="hover:text-white/80 transition-colors">Home</Link>
              <span className="mx-2">→</span>
              <Link to="/what-we-do" className="hover:text-white/80 transition-colors">What We Do</Link>
              <span className="mx-2">→</span>
              <Link to="/brand-projects" className="hover:text-white/80 transition-colors">Brand Projects</Link>
              <span className="mx-2">→</span>
              <span className="text-white/90">VIA</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              VIA — Global brand creation <span className="font-medium">from the ground up.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto font-light">
              A complete brand built for modern living — from market research and strategy to identity, packaging, and digital experience.
            </p>
          </div>
        </section>
      </div>

      <main>

        {/* About VIA Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  About <span className="font-medium">VIA.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  VIA is a global home appliances brand designed to simplify life through intelligent, human-centered technology. Created to connect with modern families, VIA blends functionality, reliability, and beauty — making innovation feel effortless.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={lifestyleImage} 
                  alt="Family lifestyle with VIA appliances" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Challenge Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={challengeImage} 
                  alt="Complexity to simplicity concept" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  The <span className="font-medium">Challenge.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  In a category saturated with technical sameness, VIA needed to stand out as the brand that humanizes innovation. Our mission was to build a complete brand from zero — one that resonates emotionally, operates globally, and reflects a promise of quality and simplicity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Research & Strategy Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="max-w-3xl mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-4">
                Defining a <span className="font-medium">Global Vision.</span>
              </h2>
              <p className="text-xl text-muted-foreground font-light">
                Grounded in research. Driven by insight.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We began with market research and audience segmentation across key global markets. Our findings revealed a universal insight: consumers seek reliability and warmth from brands that simplify life without overwhelming it.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  This shaped VIA's positioning — <span className="text-foreground font-medium">"Smart Living Made Simple."</span> The strategy defined VIA's mission (to bring comfort and convenience to every home), vision (to be the cornerstone of joyful family living), and values (Family, Care, Efficiency, Joy, Excellence).
                </p>
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={researchImage} 
                  alt="Brand research and strategy boards" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Brand Positioning Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                A Clear Promise: <span className="font-medium">Your Family, Our Promise.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We established VIA's personality and voice: friendly, confident, warm, and inclusive. Its brand architecture supports multiple product lines under a unified identity system, designed for scalability across global markets.
              </p>
            </div>
          </div>
        </section>

        {/* Identity Design Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={identityImage} 
                  alt="VIA logo and identity system" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Designing the <span className="font-medium">VIA Identity.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  The VIA logo reflects connection and flow — a bridge between people and innovation. Its geometric simplicity conveys precision and warmth.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We built a flexible identity system around VIA's distinctive Bordeaux color, paired with modern typography and gradient motion graphics that signal vitality and forward thinking.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Identity System Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                From Logo to <span className="font-medium">Living System.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We developed a full-scale visual identity system — color palette, typography, imagery style, icons, motion, and grid systems — ensuring VIA's visual language is cohesive across all touchpoints.
              </p>
            </div>
          </div>
        </section>

        {/* Packaging Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Bringing the Brand <span className="font-medium">to Life.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Product packaging and visual merchandising were designed to express clarity and trust. We built a modular layout system adaptable to multiple product lines — balancing strong visual recognition with functional clarity.
                </p>
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={packagingImage} 
                  alt="VIA product packaging design" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tone of Voice Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Speaking with <span className="font-medium">Empathy.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                VIA's tone of voice blends warmth and authority — speaking directly to families in a language of care, simplicity, and reliability. BrandMynd developed the verbal identity system, including messaging pillars, slogans, and content templates for global adaptation.
              </p>
            </div>
          </div>
        </section>

        {/* Digital Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={digitalImage} 
                  alt="VIA digital applications" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Consistency in <span className="font-medium">Every Channel.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We extended the identity to digital — defining layout grids, social media templates, and digital advertising styles to ensure a cohesive experience from screen to shelf.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Guidelines Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  A Comprehensive <span className="font-medium">Brand System.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The complete VIA Brand Guidelines covered all aspects — from strategy and visual identity to tone of voice, packaging, and media applications. This living system ensures VIA's identity remains consistent and future-ready as the brand grows globally.
                </p>
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={guidelinesImage} 
                  alt="VIA brand guidelines" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Impact that drives <span className="font-medium">growth</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12 mb-16">
              <div className="text-center animate-fade-in">
                <div className="text-5xl md:text-6xl font-light text-primary mb-4">
                  6
                </div>
                <p className="text-lg text-muted-foreground">
                  Global markets with comprehensive brand rollout
                </p>
              </div>
              <div className="text-center animate-fade-in">
                <div className="text-5xl md:text-6xl font-light text-primary mb-4">
                  100+
                </div>
                <p className="text-lg text-muted-foreground">
                  Brand touchpoints designed and implemented
                </p>
              </div>
              <div className="text-center animate-fade-in">
                <div className="text-5xl md:text-6xl font-light text-primary mb-4">
                  Award
                </div>
                <p className="text-lg text-muted-foreground">
                  Recognized for design clarity and emotional resonance
                </p>
              </div>
            </div>

            <div className="relative aspect-video rounded-sm overflow-hidden">
              <img 
                src={resultsImage} 
                alt="VIA retail environment and brand applications" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 px-6 bg-primary text-primary-foreground">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-10 leading-tight">
              See more of our <span className="font-medium">branding work.</span>
            </h2>
            
            <Button 
              size="lg"
              variant="secondary"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-6 text-lg font-medium transition-all"
              asChild
            >
              <Link to="/brand-projects">Back to Brand Projects</Link>
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default ViaProject;
