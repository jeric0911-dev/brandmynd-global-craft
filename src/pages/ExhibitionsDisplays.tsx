import { Button } from "@/components/ui/button";
import { Box, Eye, Wrench, MapPin, Palette } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroImage from "@/assets/exhibitions-hero.jpg";
import whyMattersImage from "@/assets/exhibitions-why-matters.jpg";
import exhibitionsWork1 from "@/assets/exhibitions-work-1.jpg";
import exhibitionsWork2 from "@/assets/exhibitions-work-2.jpg";
import exhibitionsWork3 from "@/assets/exhibitions-work-3.jpg";
import exhibitionsWork4 from "@/assets/exhibitions-work-4.jpg";
import exhibitionsWork5 from "@/assets/exhibitions-work-5.jpg";
import exhibitionsWork6 from "@/assets/exhibitions-work-6.jpg";

const ExhibitionsDisplays = () => {
  const capabilities = [
    {
      title: "Booth Design & Fabrication",
      description: "Custom-built exhibition spaces that stand out and perform.",
      icon: Box
    },
    {
      title: "Display Systems",
      description: "Retail and event displays designed for visibility and brand recall.",
      icon: Eye
    },
    {
      title: "Concept & 3D Visualization",
      description: "Bringing ideas to life before they're built.",
      icon: Palette
    },
    {
      title: "Production & Installation",
      description: "On-site execution across global event venues.",
      icon: Wrench
    },
    {
      title: "Brand Integration",
      description: "Consistent design language across print, digital, and spatial touchpoints.",
      icon: MapPin
    }
  ];

  const showcaseWork = [
    {
      client: "Tech Innovator",
      project: "International Expo Booth",
      image: exhibitionsWork1
    },
    {
      client: "Premium Retail",
      project: "In-Store Display System",
      image: exhibitionsWork2
    },
    {
      client: "Corporate Leader",
      project: "3D Booth Visualization",
      image: exhibitionsWork3
    },
    {
      client: "Global Enterprise",
      project: "Trade Show Installation",
      image: exhibitionsWork4
    },
    {
      client: "Brand Experience",
      project: "Immersive Event Space",
      image: exhibitionsWork5
    },
    {
      client: "Product Launch",
      project: "Exhibition Display Zone",
      image: exhibitionsWork6
    }
  ];

  const proofPoints = [
    {
      stat: "200+",
      description: "exhibition spaces built for global brands."
    },
    {
      stat: "10",
      description: "international expos executed across markets."
    },
    {
      stat: "Turnkey",
      description: "solutions from concept to build."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Exhibitions & Displays"
        description="Designing spaces that tell brand stories. Custom exhibition booths and branded displays for trade shows and events."
        canonical="/exhibitions-and-displays"
        keywords="exhibition design, booth design, trade show displays, retail displays, exhibition fabrication, 3D visualization"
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
              <span className="text-white/90">Exhibitions & Displays</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Designing spaces that{" "}
              <span className="font-medium">tell brand stories.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              From concept to construction, we create exhibition booths and branded displays that turn ideas into immersive experiences.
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
                  Where brands meet people —{" "}
                  <span className="font-medium">face to face.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Exhibitions and displays are where your brand comes alive. We design and build spaces that blend creativity, functionality, and impact — whether it's a trade show, retail display, or global expo. Every structure we create is made to attract attention, engage audiences, and express your brand identity in three dimensions.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Exhibition and display spaces"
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
              Our Exhibitions & Displays{" "}
              <span className="font-medium">Capabilities</span>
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
              Exhibitions That <span className="font-medium">Inspire</span>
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
              From design to <span className="font-medium">impact</span>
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
              Let's build your next brand space.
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

export default ExhibitionsDisplays;
