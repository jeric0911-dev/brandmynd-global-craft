import { Button } from "@/components/ui/button";
import { Sparkles, Bus, Store, Users, MonitorPlay, ArrowRight, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import heroImage from "@/assets/experiential-hero.jpg";
import whyMattersImage from "@/assets/experiential-why-matters.jpg";
import mideaBusImage from "@/assets/midea-bus-riyadh-new.jpg";
import experientialWork1 from "@/assets/experiential-work-1.jpg";
import experientialWork2 from "@/assets/experiential-work-2.jpg";
import experientialWork3 from "@/assets/experiential-work-3.jpg";
import experientialWork4 from "@/assets/experiential-work-4.jpg";
import experientialWork5 from "@/assets/experiential-work-5.jpg";
import experientialWork6 from "@/assets/experiential-work-6.jpg";

const Experiential = () => {
  const capabilities = [
    {
      title: "Events & Launches",
      description: "Concept, design, and full production of memorable brand events.",
      icon: Sparkles
    },
    {
      title: "Bus Roadshows",
      description: "Fully customizable mobile brand experiences across cities and countries.",
      icon: Bus
    },
    {
      title: "Exhibition Booths",
      description: "Design and build of impactful trade and consumer show environments.",
      icon: Store
    },
    {
      title: "On-Ground Activations",
      description: "Interactive consumer engagements and tactical brand pop-ups.",
      icon: Users
    },
    {
      title: "LED & Digital Integration",
      description: "Bespoke installations for immersive physical-digital experiences.",
      icon: MonitorPlay
    }
  ];

  const showcaseWork = [
    {
      client: "Global Tech Corp",
      project: "Product Launch Event",
      image: experientialWork1
    },
    {
      client: "National Beverage Co",
      project: "Multi-City Roadshow Campaign",
      image: experientialWork2
    },
    {
      client: "Precision Industries",
      project: "Trade Show Exhibition Booth",
      image: experientialWork3
    },
    {
      client: "Urban Lifestyle Brand",
      project: "Pop-Up Activation Series",
      image: experientialWork4
    },
    {
      client: "Innovation Summit",
      project: "Immersive LED Experience",
      image: experientialWork5
    },
    {
      client: "Enterprise Solutions",
      project: "Large-Scale Brand Experience",
      image: experientialWork6
    }
  ];

  const proofPoints = [
    {
      stat: "50+",
      description: "experiential campaigns across 10 countries."
    },
    {
      stat: "500K+",
      description: "consumers engaged through on-ground activations."
    },
    {
      stat: "100%",
      description: "customized roadshow experiences for global brands."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Experiential Marketing"
        description="Experiences that bring brands to life. Events, roadshows, activations, and immersive brand experiences that move audiences."
        canonical="/experiential"
        keywords="experiential marketing, brand activations, events, roadshows, pop-up events, brand experiences"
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
              <span className="text-white/90">Experiential</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Experiences that{" "}
              <span className="font-medium">bring brands to life.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              We create immersive, large-scale brand experiences that move audiences and shape perception.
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
                  Where engagement meets <span className="font-medium">emotion.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe experiences build deeper brand connections. From multi-city roadshows to exhibition booths and launch events, BrandMynd transforms brand messages into sensory journeys that audiences remember. Our in-house production and custom-built bus let us take your brand anywhere — literally.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Experiential brand activations and events"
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
              Our Experiential <span className="font-medium">Capabilities</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {/* Showcase Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Experiences That Move <span className="font-medium">People</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {showcaseWork.map((work, index) => (
                <div 
                  key={index}
                  className="relative aspect-square rounded-sm overflow-hidden group cursor-pointer hover-lift"
                >
                  <img 
                    src={work.image} 
                    alt={`${work.client} - ${work.project}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <div className="text-left">
                      <p className="text-sm text-white/80 mb-1 font-medium">
                        {work.client}
                      </p>
                      <h3 className="text-xl font-medium text-white">
                        {work.project}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Highlights Section - Midea Bus Roadshow */}
        <section className="py-24 px-6 bg-gradient-to-br from-[#0066CC]/5 via-background to-background">
          <div className="container max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Project{" "}
                <span className="font-medium">Highlights.</span>
              </h2>
              
              <p className="text-xl text-muted-foreground">
                See how BrandMynd brings brands to life on the move.
              </p>
            </div>

            <div className="relative aspect-[21/9] rounded-sm overflow-hidden group hover-lift">
              <img 
                src={mideaBusImage} 
                alt="Midea Moments Bus Roadshow"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-12">
                <div className="relative mb-4">
                  <h3 className="text-3xl md:text-4xl font-medium text-white drop-shadow-lg">
                    Midea Moments Roadshow — Bringing Innovation on the Move
                  </h3>
                </div>
                <p className="text-white drop-shadow-lg text-lg mb-6 max-w-2xl leading-relaxed">
                  A fully branded kitchen experience on wheels — the Midea Bus toured Riyadh during Founding Day and Ramadan, offering live cooking demos, games, influencer activations, and giveaways. The campaign drew over 13,000 registrations and millions of digital impressions, making Midea one of the most visible home appliance brands of the season.
                </p>
              </div>
              <div className="absolute bottom-12 right-12">
                <Link to="/what-we-do/experiential/midea-moments-roadshow">
                  <Button size="lg" className="group">
                    View Project Details
                    <ExternalLink className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Proof Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Engagement at <span className="font-medium">scale</span>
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
              Let's create your next unforgettable brand experience.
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

export default Experiential;
