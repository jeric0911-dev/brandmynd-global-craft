import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/ariston-hero-new.jpg";
import aboutImage from "@/assets/ariston-about-new.jpg";
import challengeImage from "@/assets/ariston-challenge-new.jpg";
import conceptImage from "@/assets/ariston-concept-new.jpg";
import designImage from "@/assets/ariston-design-new.jpg";
import experienceImage from "@/assets/ariston-experience-new.jpg";
import brandingImage from "@/assets/ariston-branding-new.jpg";
import resultsImage from "@/assets/ariston-results-new.jpg";

const AristonProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-end px-6 py-20">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Ariston 30 Years of Success Event" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="container max-w-7xl relative z-10 animate-fade-in">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-8">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/what-we-do" className="hover:text-white transition-colors">What We Do</Link>
            <span>/</span>
            <Link to="/what-we-do/corporate-events" className="hover:text-white transition-colors">Corporate Events</Link>
            <span>/</span>
            <span className="text-white">Ariston 30 Years</span>
          </nav>
          
          <h1 className="text-5xl md:text-7xl font-light mb-6 text-white">
            Ariston 30 Years of Success
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl font-light">
            A grand celebration of three decades of innovation, partnership, and excellence — designed and executed by BrandMynd.
          </p>
        </div>
      </section>

      <main>
        {/* About Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  About the <span className="font-medium">Celebration.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  To mark 30 years of collaboration between Ariston and Shaker, BrandMynd produced a milestone corporate celebration in Riyadh.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The event brought together global executives, partners, and dignitaries for an evening that blended Italian heritage with Saudi elegance — honoring the past while celebrating the future.
                </p>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={aboutImage} 
                  alt="VIP guests arriving at the event" 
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
              <div className="order-2 lg:order-1 relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={challengeImage} 
                  alt="Event production planning" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  The <span className="font-medium">Challenge.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  The celebration required a world-class production that balanced scale and intimacy.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  BrandMynd's task was to design and execute an event that reflected both brands' legacy while creating a memorable emotional experience for guests.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Concept & Strategy Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-6">
                  Concept: A Celebration{" "}
                  <span className="font-medium">of Legacy.</span>
                </h2>
                
                <p className="text-xl text-muted-foreground mb-8">
                  Designed to honor history and inspire the next chapter.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our creative direction revolved around the theme '30 Years of Success' — expressed through a blend of Italian minimalism and Saudi hospitality.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We focused on three pillars: legacy, innovation, and partnership.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every detail — from content direction to spatial design — embodied these values.
                </p>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={conceptImage} 
                  alt="Event concept and moodboard" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Event Design & Production Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Designing the <span className="font-medium">Experience.</span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                BrandMynd handled full event production — from creative design to technical direction.
              </p>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The venue was transformed into a multi-sensory environment, featuring projection mapping, custom LED stage screens, and elegant floral centerpieces.
              </p>
            </div>
            
            <div className="relative aspect-video rounded-sm overflow-hidden mb-12">
              <img 
                src={designImage} 
                alt="Event stage design and production" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-sm">
                <h3 className="text-xl font-medium mb-3">Stage Design</h3>
                <p className="text-muted-foreground leading-relaxed">
                  LED backdrop with "30 Years" motion graphics creating an immersive visual narrative.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-sm">
                <h3 className="text-xl font-medium mb-3">Venue Décor</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Gold lighting, branded table settings, and custom floral installations throughout.
                </p>
              </div>
              
              <div className="bg-background p-8 rounded-sm">
                <h3 className="text-xl font-medium mb-3">Branding</h3>
                <p className="text-muted-foreground leading-relaxed">
                  "30 Years of Success" identity integrated across signage, podiums, and giveaways.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Event Flow & Experience Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={experienceImage} 
                  alt="Guest experience at the event" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  An Evening to{" "}
                  <span className="font-medium">Remember.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Guests were welcomed through a branded reception tunnel with interactive lighting, followed by photo opportunities, speeches, and an elegant seated dinner.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  The evening featured live entertainment, keynote presentations, and a custom video tribute celebrating 30 years of partnership.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Interactive photobooth moments with branded backdrop
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Keynote presentations on premium stage setup
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Trophy and luxury gift presentation ceremony
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creative Branding Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  A Visual Story of{" "}
                  <span className="font-medium">Partnership.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  The event branding was developed as a complete identity system — logo, visual motif, and motion graphics — designed to convey strength, trust, and continuity.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The identity was extended across invitations, digital screens, and stage animations for cohesive storytelling.
                </p>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={brandingImage} 
                  alt="Event branding collateral" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                The <span className="font-medium">Result.</span>
              </h2>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The Ariston 30 Years of Success event was hailed as one of the most memorable corporate celebrations of the year — seamlessly blending production precision, creative storytelling, and hospitality.
              </p>
            </div>
            
            <div className="relative aspect-video rounded-sm overflow-hidden mb-12">
              <img 
                src={resultsImage} 
                alt="The successful event celebration" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8">
                <div className="text-5xl font-light text-primary mb-4">300+</div>
                <p className="text-lg text-muted-foreground">
                  VIP guests and partners in attendance
                </p>
              </div>
              
              <div className="text-center p-8">
                <div className="text-5xl font-light text-primary mb-4">100%</div>
                <p className="text-lg text-muted-foreground">
                  Flawless execution and event flow
                </p>
              </div>
              
              <div className="text-center p-8">
                <div className="text-5xl font-light text-primary mb-4">30</div>
                <p className="text-lg text-muted-foreground">
                  Years of partnership celebrated with excellence
                </p>
              </div>
            </div>

            <div className="mt-12 bg-secondary/30 p-8 rounded-sm">
              <p className="text-lg text-muted-foreground leading-relaxed italic">
                "The event reinforced the partnership's legacy while setting a new benchmark for premium corporate experiences in Saudi Arabia."
              </p>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              See more of our{" "}
              <span className="font-medium">event work.</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-12">
              Discover how BrandMynd creates immersive experiences for global brands.
            </p>
            
            <Button size="lg" asChild>
              <Link to="/what-we-do/corporate-events">
                Back to Corporate Events
              </Link>
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default AristonProject;
