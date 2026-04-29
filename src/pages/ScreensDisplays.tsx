import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Link } from "react-router-dom";
import { ArrowRight, Monitor, Building2, Sparkles, Tv, Wrench, ExternalLink } from "lucide-react";
import heroImage from "@/assets/screens-hero.jpg";
import bodymastersHero from "@/assets/bodymasters-hero.jpg";
import whyMattersImage from "@/assets/screens-why-matters.jpg";
import outdoorImage from "@/assets/screens-outdoor.jpg";
import indoorImage from "@/assets/screens-indoor.jpg";
import customImage from "@/assets/screens-custom.jpg";
import eventsImage from "@/assets/screens-events.jpg";
import technologyImage from "@/assets/screens-technology.jpg";
import applicationsImage from "@/assets/screens-applications.jpg";
import supportImage from "@/assets/screens-support.jpg";

const ScreensDisplays = () => {
  const capabilities = [
    {
      icon: Building2,
      title: "Outdoor Displays",
      description: "Large-format billboards and façades engineered for visibility and weather durability.",
      image: outdoorImage
    },
    {
      icon: Monitor,
      title: "Indoor Displays",
      description: "High-definition digital walls for retail, events, and showrooms.",
      image: indoorImage
    },
    {
      icon: Sparkles,
      title: "Custom Installations",
      description: "Architectural and creative displays tailored to specific brand experiences.",
      image: customImage
    },
    {
      icon: Tv,
      title: "Event & Stage Screens",
      description: "Modular systems for conferences, exhibitions, and live shows.",
      image: eventsImage
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      description: "Full-service management, calibration, and on-site assistance.",
      image: supportImage
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="relative">
        <Header />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="LED Display Technology" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
          </div>
          
          <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Technology that{" "}
              <span className="font-medium">transforms spaces.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              High-performance LED displays for outdoor, indoor, and customized applications — built for brilliance and reliability.
            </p>

            <Link to="/contact">
              <Button size="lg" className="group">
                Book a Capabilities Call
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <main>
        {/* Why It Matters Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  Visibility meets{" "}
                  <span className="font-medium">experience.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Screens and displays are more than media surfaces — they're storytelling platforms.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  BrandMynd delivers LED systems that combine precision engineering with aesthetic design, turning every screen into an immersive brand experience.
                </p>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={whyMattersImage} 
                  alt="LED Display Systems"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Our Display{" "}
                <span className="font-medium">Capabilities.</span>
              </h2>
              
              <p className="text-xl text-muted-foreground">
                End-to-end LED display solutions for every environment.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <div 
                    key={index}
                    className="group relative aspect-[4/3] rounded-sm overflow-hidden hover-lift"
                  >
                    <img 
                      src={capability.image} 
                      alt={capability.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-8">
                      <Icon className="w-8 h-8 text-primary mb-4" />
                      <h3 className="text-2xl font-medium text-white mb-3">
                        {capability.title}
                      </h3>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {capability.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technology & Design Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden group order-2 lg:order-1">
                <img 
                  src={technologyImage} 
                  alt="LED Display Engineering"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-6 animate-fade-in order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light">
                  Engineered for{" "}
                  <span className="font-medium">impact.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Each screen solution is built with precision technology, flexible design, and seamless integration in mind.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our experts manage every phase — from concept and engineering to installation and post-service maintenance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Applications Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  Designed for{" "}
                  <span className="font-medium">every space.</span>
                </h2>
                
                <p className="text-lg text-primary font-medium">
                  Corporate • Retail • Events • Outdoor Advertising • Architectural Displays
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our installations enhance communication and experience — amplifying visibility and engagement for brands and venues across industries.
                </p>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={applicationsImage} 
                  alt="LED Display Applications"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Project Highlights Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Project{" "}
                <span className="font-medium">Highlights.</span>
              </h2>
              
              <p className="text-xl text-muted-foreground">
                See how BrandMynd transforms spaces with advanced LED technology.
              </p>
            </div>

            <div className="relative aspect-[21/9] rounded-sm overflow-hidden group hover-lift">
              <img 
                src={bodymastersHero} 
                alt="Body Masters LED Installation"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-12">
                <h3 className="text-3xl md:text-4xl font-medium text-white mb-4">
                  Body Masters — 360° LED Cube
                </h3>
                <p className="text-white/90 text-lg mb-6 max-w-2xl">
                  Custom-engineered ceiling-hung LED display transforming a flagship gym in Riyadh.
                </p>
                <div>
                  <Link to="/projects/bodymasters-led">
                    <Button size="lg" className="group">
                      View Full Project Highlights
                      <ExternalLink className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* After-Sales & Support Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden group order-2 lg:order-1">
                <img 
                  src={supportImage} 
                  alt="LED Display Support & Maintenance"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-6 animate-fade-in order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light">
                  Performance that{" "}
                  <span className="font-medium">lasts.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We go beyond installation — providing technical support, routine calibration, and system upgrades to keep every screen performing at its peak.
                </p>
                
                <ul className="space-y-3 text-lg text-muted-foreground">
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>24/7 technical support and troubleshooting</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Routine calibration and color accuracy maintenance</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>System upgrades and performance optimization</span>
                  </li>
                </ul>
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

export default ScreensDisplays;
