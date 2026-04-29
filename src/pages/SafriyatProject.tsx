import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import heroImage from "@/assets/safriyat-hero.jpg";
import identityImage from "@/assets/safriyat-identity.jpg";
import aboutImage from "@/assets/safriyat-about.jpg";
import challengeImage from "@/assets/safriyat-challenge.jpg";
import strategyImage from "@/assets/safriyat-strategy.jpg";
import applicationsImage from "@/assets/safriyat-applications.jpg";
import digitalImage from "@/assets/safriyat-digital.jpg";
import collateralsImage from "@/assets/safriyat-collaterals.jpg";
import resultsImage from "@/assets/safriyat-results.jpg";

const SafriyatProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative">
        <Header />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Safriyat travel brand" 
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
              <Link to="/brand-creation" className="hover:text-white/80 transition-colors">Brand Creation</Link>
              <span className="mx-2">→</span>
              <Link to="/brand-projects" className="hover:text-white/80 transition-colors">Brand Projects</Link>
              <span className="mx-2">→</span>
              <span className="text-white/90">Safriyat</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Safriyat — <span className="font-medium">Take Me There.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto font-light">
              Building a connected travel brand for a new era of mobility and trust.
            </p>
          </div>
        </section>
      </div>

      <main>
        {/* About Safriyat Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  About <span className="font-medium">Safriyat.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Safriyat is a leading regional travel management company offering corporate, leisure, and digital booking solutions.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With a growing online presence and enterprise partnerships, Safriyat redefines convenience and care in travel — blending technology with personalized service.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={aboutImage} 
                  alt="Digital travel booking interface" 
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
                  alt="Brand evolution concept" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  The <span className="font-medium">Challenge.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Safriyat's existing identity lacked distinction and modern appeal.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The brand needed a scalable system that could perform across physical and digital touchpoints while embodying warmth, trust, and efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Strategy & Positioning Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Designing the <span className="font-medium">Modern Journey.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  BrandMynd's strategy began with redefining Safriyat's core purpose — to make travel effortless and inspiring.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The brand was positioned as a reliable companion in motion, equally focused on human connection and digital convenience.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={strategyImage} 
                  alt="Travel brand moodboard" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Visual Identity Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                A Brand That <span className="font-medium">Moves with You.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                The Safriyat logo draws inspiration from the shape of a journey — forward-flowing, dynamic, and open.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                The bright yellow represents optimism and energy, while the blue conveys reliability and calm.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The handwritten logotype balances modern digital accessibility with human warmth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative aspect-square rounded-sm overflow-hidden">
                <img 
                  src={identityImage} 
                  alt="Safriyat brand identity" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="relative aspect-square rounded-sm overflow-hidden">
                <img 
                  src={applicationsImage} 
                  alt="Brand applications" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Digital Presence Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={digitalImage} 
                  alt="Digital booking interfaces" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Travel, <span className="font-medium">Simplified.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  We developed a full digital ecosystem for Safriyat — including booking portal interface concepts, app UI guidelines, and responsive web templates.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Each element reinforces usability, clarity, and seamless experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Collaterals Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Extending the <span className="font-medium">Journey.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From travel documents to promotional materials, BrandMynd ensured every touchpoint — print or digital — reflects Safriyat's professional yet approachable tone.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={collateralsImage} 
                  alt="Brand collaterals and stationery" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tone of Voice Section */}
        <section className="py-24 px-6">
          <div className="container max-w-4xl">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Speaking with <span className="font-medium">Clarity and Care.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Safriyat's tone of voice is approachable, reassuring, and precise — guiding travelers with empathy and confidence.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-3 text-foreground">
                    Ease in Every Step
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Making travel planning effortless and intuitive
                  </p>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-3 text-foreground">
                    Personalized by People, Powered by Tech
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Blending human touch with digital efficiency
                  </p>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-medium mb-3 text-foreground">
                    Your Journey, Simplified
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Clear communication at every touchpoint
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Impact Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1 relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={resultsImage} 
                  alt="Brand results composite" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  The <span className="font-medium">Result.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Safriyat emerged as a revitalized, future-ready travel brand — positioned for regional growth with a consistent visual and digital identity.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The rebrand unified the company's communications, reinforced trust, and created a distinct emotional connection with travelers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 px-6 bg-primary text-primary-foreground">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6 leading-tight">
              See more of our branding work.
            </h2>
            
            <p className="text-xl text-primary-foreground/90 mb-10 font-light">
              Explore how BrandMynd transforms service brands into experiences.
            </p>
            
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
      </main>

      <Footer />
    </div>
  );
};

export default SafriyatProject;
