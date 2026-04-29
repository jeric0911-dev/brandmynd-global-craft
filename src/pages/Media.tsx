import { Button } from "@/components/ui/button";
import { MonitorPlay, Radio, Tv, BarChart3, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroImage from "@/assets/media-hero.jpg";
import whyMattersImage from "@/assets/media-why-matters.jpg";
import mediaWork1 from "@/assets/media-work-1.jpg";
import mediaWork2 from "@/assets/media-work-2.jpg";
import mediaWork3 from "@/assets/media-work-3.jpg";
import mediaWork4 from "@/assets/media-work-4.jpg";
import mediaWork5 from "@/assets/media-work-5.jpg";
import mediaWork6 from "@/assets/media-work-6.jpg";

const Media = () => {
  const capabilities = [
    {
      title: "OOH Advertising",
      description: "Billboards, digital screens, and outdoor domination strategies.",
      icon: MonitorPlay
    },
    {
      title: "Radio & TV",
      description: "Spot production, planning, and prime placement.",
      icon: Radio
    },
    {
      title: "LED Screens",
      description: "Outdoor, indoor, and bespoke LED project installations.",
      icon: Tv
    },
    {
      title: "Media Planning & Buying",
      description: "Data-led targeting, optimization, and reporting.",
      icon: BarChart3
    },
    {
      title: "Performance Analytics",
      description: "Transparent reporting and ROI tracking.",
      icon: TrendingUp
    }
  ];

  const showcaseWork = [
    {
      client: "Prime Retail Group",
      project: "OOH Billboard Campaign",
      image: mediaWork1
    },
    {
      client: "National Broadcast",
      project: "TV Commercial Production",
      image: mediaWork2
    },
    {
      client: "Metro Shopping Center",
      project: "LED Screen Installation",
      image: mediaWork3
    },
    {
      client: "Urban Transit Authority",
      project: "Digital OOH Campaign",
      image: mediaWork4
    },
    {
      client: "Regional Media Network",
      project: "Radio Campaign Series",
      image: mediaWork5
    },
    {
      client: "Luxury Tower",
      project: "Architectural LED Display",
      image: mediaWork6
    }
  ];

  const proofPoints = [
    {
      stat: "15M+",
      description: "impressions across GCC."
    },
    {
      stat: "+38%",
      description: "brand recall for national campaign."
    },
    {
      stat: "120",
      description: "LED installations for top-tier clients."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Media Planning & Buying"
        description="Media that commands attention. OOH advertising, radio, TV, LED screens, and data-led media planning that delivers measurable impact."
        canonical="/media"
        keywords="media planning, media buying, OOH advertising, outdoor advertising, LED screens, TV advertising, radio advertising"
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
              <span className="text-white/90">Media</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Media that{" "}
              <span className="font-medium">commands attention.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              From outdoor to on-air, we plan, buy, and execute media that delivers measurable impact.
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
                  Where strategy meets <span className="font-medium">visibility.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our media practice combines insight-driven strategy with flawless execution. We plan and activate across every channel — OOH, radio, TV, and digital — optimizing every impression for awareness, recall, and ROI. From iconic billboards to bespoke LED installations, BrandMynd turns exposure into impact.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Media planning and execution strategy"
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
              Our Media <span className="font-medium">Capabilities</span>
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
              Visibility that drives <span className="font-medium">results</span>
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
              Measured exposure. <span className="font-medium">Proven performance.</span>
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
              Let's plan your next market-dominating media campaign.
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

export default Media;
