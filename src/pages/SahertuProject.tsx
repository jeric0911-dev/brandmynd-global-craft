import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/sahertu-hero.jpg";
import lifestyleImage from "@/assets/sahertu-lifestyle.jpg";
import challengeImage from "@/assets/sahertu-challenge.jpg";
import identityImage from "@/assets/sahertu-identity.jpg";
import applicationsImage from "@/assets/sahertu-applications.jpg";
import menuImage from "@/assets/sahertu-menu.jpg";
import interiorImage from "@/assets/sahertu-interior.jpg";
import photographyImage from "@/assets/sahertu-photography.jpg";
import resultsImage from "@/assets/sahertu-results.jpg";

const SahertuProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Sahertu Restaurant Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container max-w-7xl relative z-10 pt-20">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/80 mb-8 animate-fade-in">
            <Link to="/" className="hover:text-white transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/what-we-do" className="hover:text-white transition-colors">
              What We Do
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/what-we-do/brand" className="hover:text-white transition-colors">
              Brand Creation
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/what-we-do/brand/brand-projects" className="hover:text-white transition-colors">
              Brand Projects
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Sahertu</span>
          </nav>

          <div className="max-w-4xl animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Sahertu — Where brand and space meet in harmony.
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed">
              A full brand creation for Jeddah's premium dining destination — from visual identity and applications to interior concept and mood.
            </p>
          </div>
        </div>
      </section>

      {/* About Sahertu Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                About Sahertu.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed mb-6">
                Sahertu is a premium restaurant concept in Jeddah offering an immersive dining experience that blends cultural nostalgia with modern elegance.
              </p>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                The name 'Sahertu' evokes warmth, hospitality, and artistry — values deeply rooted in the region's culinary heritage.
              </p>
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in">
              <img 
                src={lifestyleImage}
                alt="Sahertu dining atmosphere"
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
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in order-2 lg:order-1">
              <img 
                src={challengeImage}
                alt="Brand development process"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="animate-fade-in order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Challenge.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                The vision was to create a restaurant identity that feels both nostalgic and contemporary — luxurious yet welcoming. BrandMynd was tasked with building the entire brand experience, ensuring coherence from the logo and menu design to the space itself.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Identity Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Designing the Sahertu Identity.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed mb-6">
                The identity merges modern typography with classic Arabic calligraphy — symbolizing a meeting point between tradition and refinement.
              </p>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                The custom bilingual logo reflects balance and flow, supported by a brass-gold accent palette representing sophistication and warmth.
              </p>
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in">
              <img 
                src={identityImage}
                alt="Sahertu brand identity"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visual System Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in order-2 lg:order-1">
              <img 
                src={applicationsImage}
                alt="Brand applications"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="animate-fade-in order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                A Rich Visual Language.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                We created a visual system rooted in geometric Arabesque patterns and brass detailing. These motifs extend into applications, packaging, signage, and environmental graphics, creating a unified sensory experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Applications Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                From Paper to Experience.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                The brand comes to life across all customer touchpoints — from handcrafted menus inspired by vinyl records, to bespoke stationery and packaging.
              </p>
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in">
              <img 
                src={menuImage}
                alt="Menu design concept"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interior Mood Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in order-2 lg:order-1">
              <img 
                src={interiorImage}
                alt="Interior mood concept"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="animate-fade-in order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Designing the Atmosphere.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                BrandMynd extended Sahertu's identity into the interior mood — blending art deco curves, soft arches, terrazzo flooring, and deep hues of green and gold. The result: a timeless interior that mirrors the brand's character — poetic, intimate, and refined.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photography Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Capturing the Sahertu Mood.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                Photography follows a cinematic, intimate tone — spotlighting each dish with contrast lighting and subtle human presence, capturing the artistry behind every experience.
              </p>
            </div>
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in">
              <img 
                src={photographyImage}
                alt="Food photography art direction"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-video rounded-sm overflow-hidden animate-fade-in order-2 lg:order-1">
              <img 
                src={resultsImage}
                alt="Sahertu brand results"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="animate-fade-in order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Result.
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed mb-6">
                Sahertu stands as a new symbol of elevated Saudi dining — an example of how brand creation and interior design can work hand in hand to create emotional resonance.
              </p>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                The unified experience has helped Sahertu position itself as a luxury dining destination with cultural soul.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            See more of our restaurant branding work.
          </h2>
          <p className="text-xl font-light mb-8 opacity-90">
            Discover how BrandMynd designs immersive hospitality brands.
          </p>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-6 text-lg font-medium transition-all"
            asChild
          >
            <Link to="/what-we-do/brand/brand-projects">Back to Brand Projects</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SahertuProject;