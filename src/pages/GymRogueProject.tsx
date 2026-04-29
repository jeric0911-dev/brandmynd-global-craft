import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Home, ChevronRight } from "lucide-react";
import heroImage from "@/assets/gymrogue-hero.jpg";
import heroDetailImage from "@/assets/gymrogue-hero-detail.jpg";
import aboutImage from "@/assets/gymrogue-about.jpg";
import challengeImage from "@/assets/gymrogue-challenge.jpg";
import strategyImage from "@/assets/gymrogue-strategy.jpg";
import applicationsImage from "@/assets/gymrogue-applications.jpg";
import messagingImage from "@/assets/gymrogue-messaging.jpg";
import digitalImage from "@/assets/gymrogue-digital.jpg";
import resultsImage from "@/assets/gymrogue-results.jpg";

const GymRogueProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-black">
          <img 
            src={heroDetailImage} 
            alt="GymRogue Brand Power in Motion" 
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        
        <div className="container max-w-6xl relative z-10">
          <div className="mb-8 flex items-center gap-2 text-sm text-white/80">
            <Link to="/" className="hover:text-white transition-colors">
              <Home className="h-4 w-4" />
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/what-we-do" className="hover:text-white transition-colors">
              What We Do
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/what-we-do/brand/brand-projects" className="hover:text-white transition-colors">
              Brand Projects
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">GymRogue</span>
          </div>
          
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-light mb-6 text-white">
              GymRogue — Power in Motion.
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 font-light leading-relaxed">
              A bold American gym apparel brand built from strategy to visual identity — made for those who train with intent.
            </p>

            <Link to="/what-we-do/brand/brand-projects" className="inline-flex items-center text-white hover:text-white/80 transition-colors group">
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
              Back to Brand Projects
            </Link>
          </div>
        </div>
      </section>

      {/* About GymRogue Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                About GymRogue.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                GymRogue is an American gym and activewear brand inspired by the mindset of modern athletes — those who push limits and embrace discipline without conformity.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The brand represents performance, individuality, and defiance — challenging the norms of mainstream athletic fashion.
              </p>
            </div>
            
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <img 
                src={aboutImage} 
                alt="GymRogue branded gym accessories"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <img 
                src={challengeImage} 
                alt="The challenge in fitness market"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Challenge.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                The fitness apparel market is crowded with lookalike brands.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                GymRogue needed a visual and strategic identity that could stand out — one that speaks to serious athletes through grit, design clarity, and emotional power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Strategy Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              Positioning the Rebel Athlete.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              BrandMynd positioned GymRogue as a performance lifestyle brand built for those who train with purpose and live with intention.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Its message — <span className="font-medium text-primary">"Train. Endure. Evolve."</span> — captures a community defined by resilience and individuality.
            </p>
          </div>
          
          <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
            <img 
              src={strategyImage} 
              alt="Brand strategy moodboard"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Visual Identity Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              Designing the Mark of Strength.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              The GymRogue logo embodies controlled aggression — a bold icon that fuses power and minimalism.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Its geometric face and red-black color palette symbolize discipline, fearlessness, and self-mastery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black flex items-center justify-center p-12">
              <img 
                src={heroImage} 
                alt="GymRogue logo"
                className="w-full h-full object-contain"
              />
            </div>
            
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <img 
                src={applicationsImage} 
                alt="GymRogue brand applications"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand System & Applications Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              From Apparel to Experience.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              We extended the visual identity into a full brand system — including packaging, digital templates, merchandise applications, and social content design.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every asset reflects the brand's DNA: bold, sleek, and unapologetically confident.
            </p>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
            <img 
              src={applicationsImage} 
              alt="GymRogue brand system applications"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Tone of Voice & Messaging Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Speak Like a Rogue.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                The verbal identity is concise, empowering, and real — reflecting the athlete's mindset.
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium text-foreground">Discipline Over Motivation</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium text-foreground">Strength Through Consistency</p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <p className="font-medium text-foreground">Defy Ordinary</p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mt-6">
                The tone remains raw yet elevated, designed to engage both hardcore athletes and aspirational gym-goers.
              </p>
            </div>
            
            <div className="relative aspect-square overflow-hidden rounded-sm">
              <img 
                src={messagingImage} 
                alt="GymRogue campaign messaging"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Digital & Social Presence Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              A Brand Built for the Digital Arena.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              We created GymRogue's online brand direction — defining its social content framework, product photography style, and tone for digital storytelling.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The result: a digital-first identity system ready for global scaling.
            </p>
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
            <img 
              src={digitalImage} 
              alt="GymRogue digital presence"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Results & Impact Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <img 
                src={resultsImage} 
                alt="GymRogue branded apparel results"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Result.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                GymRogue emerged as a distinctive voice in the performance apparel space — a challenger brand designed to connect with modern athletes who value authenticity, intensity, and individuality.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-background p-6 rounded-sm">
                  <div className="text-3xl font-light text-primary mb-2">360°</div>
                  <p className="text-sm text-muted-foreground">Brand System Coverage</p>
                </div>
                <div className="bg-background p-6 rounded-sm">
                  <div className="text-3xl font-light text-primary mb-2">7</div>
                  <p className="text-sm text-muted-foreground">Brand Touchpoints</p>
                </div>
                <div className="bg-background p-6 rounded-sm">
                  <div className="text-3xl font-light text-primary mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Ready to Scale</p>
                </div>
                <div className="bg-background p-6 rounded-sm">
                  <div className="text-3xl font-light text-primary mb-2">US</div>
                  <p className="text-sm text-muted-foreground">Market Launch Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            See more of our branding work.
          </h2>
          <p className="text-xl mb-8 opacity-90 font-light">
            Explore how BrandMynd builds global performance brands from strategy to launch.
          </p>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-6"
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

export default GymRogueProject;
