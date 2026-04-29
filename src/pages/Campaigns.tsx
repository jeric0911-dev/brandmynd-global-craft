import { Button } from "@/components/ui/button";
import { Target, Film, Share2, Megaphone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroImage from "@/assets/campaigns-hero.jpg";
import whyMattersImage from "@/assets/campaigns-why-matters.jpg";
import campaignWork1 from "@/assets/campaigns-work-1.jpg";
import campaignWork2 from "@/assets/campaigns-work-2.jpg";
import campaignWork3 from "@/assets/campaigns-work-3.jpg";
import campaignWork4 from "@/assets/campaigns-work-4.jpg";
import campaignWork5 from "@/assets/campaigns-work-5.jpg";
import campaignWork6 from "@/assets/campaigns-work-6.jpg";

const Campaigns = () => {
  const capabilities = [
    {
      title: "Integrated Campaigns",
      description: "Strategy, creative direction, and rollout across platforms.",
      icon: Target
    },
    {
      title: "Film & Content Production",
      description: "TVCs, digital films, and social-first content that converts.",
      icon: Film
    },
    {
      title: "Social Media",
      description: "Creative storytelling, content calendars, and performance-driven campaigns.",
      icon: Share2
    },
    {
      title: "Public Relations (PR)",
      description: "Narrative crafting, press relations, and brand reputation amplification.",
      icon: Megaphone
    }
  ];

  const showcaseWork = [
    {
      client: "Apex Retail",
      project: "OOH Digital Campaign",
      image: campaignWork1
    },
    {
      client: "Fusion Studios",
      project: "Commercial Production",
      image: campaignWork2
    },
    {
      client: "Nexus Digital",
      project: "Social Media Campaign",
      image: campaignWork3
    },
    {
      client: "Paragon Events",
      project: "Brand Activation Launch",
      image: campaignWork4
    },
    {
      client: "Crescent Media",
      project: "Press Launch Event",
      image: campaignWork5
    },
    {
      client: "Velocity Brands",
      project: "Integrated Digital Campaign",
      image: campaignWork6
    }
  ];

  const proofPoints = [
    {
      stat: "+55%",
      description: "engagement uplift for leading FMCG brand."
    },
    {
      stat: "Award-winning",
      description: "integrated campaign across 3 GCC markets."
    },
    {
      stat: "2.5M",
      description: "organic views in first week."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Marketing Campaigns"
        description="Creative campaigns that move markets. From strategy to storytelling, we craft integrated campaigns that connect, perform, and inspire."
        canonical="/campaigns"
        keywords="marketing campaigns, integrated campaigns, advertising, social media marketing, PR, content production"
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
              <span className="text-white/90">Campaigns</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Creative campaigns that{" "}
              <span className="font-medium">move markets.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              From strategy to storytelling, we craft integrated campaigns that connect, perform, and inspire.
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
                  Ideas that work across <span className="font-medium">every channel.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We don't just create campaigns — we engineer impact. From creative concepts to cross-channel rollout, every campaign we build is grounded in strategy, relevance, and measurable results. Whether it's a film, a PR activation, or a social movement, we make brands unforgettable.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Campaign creation and activation process"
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
              Our Campaign <span className="font-medium">Capabilities</span>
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

        {/* Showcase Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Campaigns That Deliver <span className="font-medium">Results</span>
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

        {/* Results & Proof Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Turning creativity into <span className="font-medium">measurable growth</span>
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
              Let's craft your next market-moving campaign.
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

export default Campaigns;
