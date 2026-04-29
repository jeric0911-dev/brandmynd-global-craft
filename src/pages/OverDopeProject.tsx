import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Link } from "react-router-dom";
import heroImage from "@/assets/overdope-hero.jpg";
import aboutImage from "@/assets/overdope-about.jpg";
import challengeImage from "@/assets/overdope-challenge.jpg";
import strategyImage from "@/assets/overdope-strategy.jpg";
import identityImage from "@/assets/overdope-identity.jpg";
import apparelImage from "@/assets/overdope-apparel.jpg";
import messagingImage from "@/assets/overdope-messaging.jpg";
import digitalImage from "@/assets/overdope-digital.jpg";
import resultsImage from "@/assets/overdope-results.jpg";

const OverDopeProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="OverDope streetwear brand" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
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
            <span className="text-white/90">OverDope</span>
          </nav>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            OverDope — <span className="font-medium">Not Just Dope.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto font-light">
            A fearless street fashion brand designed to own the culture of individuality.
          </p>
        </div>
      </section>

      {/* About OverDope Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                About OverDope.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                OverDope is a street fashion apparel company born from the energy of youth culture and creative defiance.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                It celebrates self-expression, individuality, and freedom — a movement that's more than fashion, it's an attitude.
              </p>
            </div>
            
            <div className="relative aspect-square rounded-sm overflow-hidden">
              <img 
                src={aboutImage} 
                alt="OverDope streetwear lookbook" 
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
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden order-2 md:order-1">
              <img 
                src={challengeImage} 
                alt="Design challenge board" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Challenge.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                The urban fashion scene is saturated, but few brands truly speak to authenticity.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                OverDope needed a design and brand voice that felt unapologetic — raw, inclusive, and confident enough to represent real street style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy & Positioning Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Owning the Streets.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                BrandMynd positioned OverDope as a streetwear brand that blends authenticity with artistry.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The strategy centered around empowerment through creativity — "Not Just Dope" became a declaration of originality and mindset.
              </p>
            </div>
            
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <img 
                src={strategyImage} 
                alt="Street culture moodboard" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Identity & Design Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              Designing the Culture.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              The identity system was built to feel bold yet flexible — strong typographic statements, textured patterns, and adaptable colorways.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The aesthetic mixes nostalgia with modern minimalism, creating a visual language that feels both timeless and trend-setting.
            </p>
          </div>

          <div className="relative aspect-video rounded-sm overflow-hidden">
            <img 
              src={identityImage} 
              alt="OverDope brand identity applications" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Apparel Direction Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <img 
                src={apparelImage} 
                alt="OverDope apparel lifestyle" 
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Wear the Mindset.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                BrandMynd developed the apparel and print direction — from typography-based graphics to limited-edition designs.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The collection reflects the brand's DNA: fearless, expressive, and effortlessly cool.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tone & Messaging Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                Speak Street. Stay Real.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                OverDope's tone of voice is conversational, confident, and self-aware — built around honesty, community, and personal style.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                Messaging pillars include:
              </p>
              <ul className="space-y-2 text-lg text-muted-foreground">
                <li>• Not Just Dope — Be Original.</li>
                <li>• Culture Starts Here.</li>
                <li>• Own Your Hustle.</li>
              </ul>
            </div>
            
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <img 
                src={messagingImage} 
                alt="Typography and messaging" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Digital & Brand Rollout Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              From Concept to Culture.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              We translated OverDope's identity across digital platforms — defining the tone, visuals, and experience for its website, e-commerce, and social channels.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The brand aesthetic feels raw yet curated, connecting streetwear fans through shared mindset and emotion.
            </p>
          </div>

          <div className="relative aspect-video rounded-sm overflow-hidden">
            <img 
              src={digitalImage} 
              alt="Digital brand presence" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Results & Impact Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <img 
                src={resultsImage} 
                alt="OverDope brand results" 
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
                The Result.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                OverDope emerged as a lifestyle brand with cultural traction — instantly recognizable for its attitude and visual strength.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                It proved how BrandMynd transforms creative energy into lasting identity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4">
            See more of our fashion branding work.
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Explore how BrandMynd builds lifestyle brands that move culture.
          </p>
          <Link 
            to="/brand-projects"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-colors rounded-md font-medium"
          >
            Back to Brand Projects
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OverDopeProject;
