import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Building2, Users, Award, Sparkles, Lightbulb } from "lucide-react";
import SEO from "@/components/SEO";
import heroImage from "@/assets/corporate-hero.jpg";
import whyMattersImage from "@/assets/corporate-why-matters.jpg";
import aristonProjection from "@/assets/corporate-ariston-projection.jpg";
import aristonStage from "@/assets/corporate-ariston-stage.jpg";
import aristonReception from "@/assets/corporate-ariston-reception.jpg";
import aristonTable from "@/assets/corporate-ariston-table.jpg";
import aristonGifts from "@/assets/corporate-ariston-gifts.jpg";
import aristonEntertainment from "@/assets/corporate-ariston-entertainment.jpg";
import productionImage from "@/assets/corporate-production.jpg";
import resultsImage from "@/assets/corporate-results.jpg";

const CorporateEvents = () => {
  const capabilities = [
    {
      icon: Building2,
      title: "Anniversaries & Milestones",
      description: "Elegant brand celebrations that honor legacy and success."
    },
    {
      icon: Sparkles,
      title: "Product Launches",
      description: "Immersive, story-driven unveilings that capture attention and media."
    },
    {
      icon: Users,
      title: "Leadership Summits",
      description: "Executive-level experiences designed to inspire and align."
    },
    {
      icon: Award,
      title: "Award Ceremonies & Recognition",
      description: "Stage, production, and storytelling built around achievement."
    },
    {
      icon: Lightbulb,
      title: "Brand Activations",
      description: "Creative engagements that connect people with purpose."
    }
  ];

  const aristonHighlights = [
    {
      title: "Building Projection",
      image: aristonProjection,
      description: "30th Anniversary branding with elegant illumination"
    },
    {
      title: "Stage Design",
      image: aristonStage,
      description: "Professional LED screens and sophisticated staging"
    },
    {
      title: "Guest Experience",
      image: aristonReception,
      description: "Premium reception and photo opportunities"
    },
    {
      title: "Table Styling",
      image: aristonTable,
      description: "Elegant centerpieces and fine dining details"
    },
    {
      title: "Luxury Gifts",
      image: aristonGifts,
      description: "Branded trophies and premium giveaways"
    },
    {
      title: "Entertainment",
      image: aristonEntertainment,
      description: "Live performances with world-class production"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Corporate Events"
        description="Corporate experiences that inspire connection. From anniversaries to executive summits, we create immersive events that strengthen relationships."
        canonical="/what-we-do/corporate-events"
        keywords="corporate events, product launches, leadership summits, award ceremonies, brand activations, corporate celebrations"
      />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Corporate Events" 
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
            <span className="text-white/90">Corporate Events</span>
          </nav>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            Corporate experiences that{" "}
            <span className="font-medium">inspire connection.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light">
            From anniversaries to executive summits, we create immersive corporate events that strengthen relationships and celebrate achievement.
          </p>
        </div>
      </section>

      <main>
        {/* Why It Matters Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Events that turn brands{" "}
                  <span className="font-medium">into experiences.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Corporate events are where a company's values, people, and purpose come to life.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  BrandMynd designs events that merge strategy and storytelling — transforming milestones into meaningful brand moments.
                </p>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Corporate event experience" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Our Corporate Event <span className="font-medium">Capabilities</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => (
                <div 
                  key={index}
                  className="bg-background p-8 rounded-sm hover-lift"
                >
                  <capability.icon className="w-12 h-12 mb-6 text-primary" />
                  <h3 className="text-xl font-medium mb-3">{capability.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Project Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="text-center mb-16">
              <p className="text-sm uppercase tracking-wider text-primary mb-4 font-medium">
                Project Highlights
              </p>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Celebrating <span className="font-medium">30 Years of Success</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                For Ariston and Shaker Group's 30th anniversary, BrandMynd produced a high-level corporate celebration — blending Italian heritage with Saudi elegance. From venue projection and stage design to guest experience, giveaways, and live entertainment, every detail embodied precision and storytelling.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {aristonHighlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="relative aspect-[4/3] rounded-sm overflow-hidden group hover-lift"
                >
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-6">
                    <div>
                      <h3 className="text-xl font-medium text-white mb-2">
                        {highlight.title}
                      </h3>
                      <p className="text-white/80 text-sm">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" variant="outline" asChild>
                <Link to="/projects/ariston-30-years">
                  View Full Project Highlights
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Experience & Production Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={productionImage} 
                  alt="Event production process" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  From concept{" "}
                  <span className="font-medium">to applause.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We manage every layer of event creation — strategy, concept design, production, and execution — ensuring seamless flow and unmatched attention to detail.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Delivering{" "}
                  <span className="font-medium">measurable impact.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Our events strengthen client relationships, drive engagement, and generate earned visibility — always grounded in creative excellence and operational precision.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Successful delivery of high-profile corporate events across Saudi Arabia
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      Seamless integration of brand storytelling and on-site experience
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground">
                      High client satisfaction and repeat collaboration
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={resultsImage} 
                  alt="Successful corporate event" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <CTABanner />
        <Footer />
      </main>
    </div>
  );
};

export default CorporateEvents;
