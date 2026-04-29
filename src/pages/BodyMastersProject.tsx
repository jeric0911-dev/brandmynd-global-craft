import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import heroImage from "@/assets/bodymasters-hero.jpg";
import aboutImage from "@/assets/bodymasters-about.jpg";
import scopeImage from "@/assets/bodymasters-scope.jpg";
import technicalImage from "@/assets/bodymasters-technical.jpg";
import executionImage from "@/assets/bodymasters-execution.jpg";
import installationImage from "@/assets/bodymasters-installation.jpg";
import impactImage from "@/assets/bodymasters-impact.jpg";

const BodyMastersProject = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative">
        <Header />
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20 overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Body Masters LED Cube Installation" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
          </div>
          
          <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Body Masters —{" "}
              <span className="font-medium">Immersive In-Gym LED Experience.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
              A custom-engineered, ceiling-hung 360° LED cube redefining visual engagement inside a leading Saudi fitness brand.
            </p>

            <Link to="/what-we-do/screens-and-displays" className="inline-flex items-center text-white hover:text-white/80 transition-colors group">
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
              Back to Screens & Displays
            </Link>
          </div>
        </section>
      </div>

      <main>
        {/* About the Project Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  About the{" "}
                  <span className="font-medium">Installation.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Body Masters, one of Saudi Arabia's leading fitness brands, partnered with BrandMynd to design and install a central digital display feature for its flagship gym in Riyadh.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The result: a 360° LED cube suspended above the training area — combining dynamic content, engineering precision, and visual performance.
                </p>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={aboutImage} 
                  alt="Body Masters Installation Process"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Scope of Work Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden group order-2 lg:order-1">
                <img 
                  src={scopeImage} 
                  alt="LED Cube Scaffolding and Assembly"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-8 animate-fade-in order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light">
                  Scope of{" "}
                  <span className="font-medium">Work.</span>
                </h2>
                
                <ul className="space-y-4 text-lg text-muted-foreground">
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Concept design and structural engineering</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Fabrication of custom hanging LED cube structure</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Supply and installation of four synchronized high-definition screens</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Integration of playback systems and content management</span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <span>Testing, calibration, and staff training</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Overview Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  Built for{" "}
                  <span className="font-medium">Performance.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Each side of the LED cube measures approximately 3.84 × 1.92 meters, forming a four-sided display suspended at the gym's center.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The system delivers seamless 360° visibility with vibrant color accuracy, optimized for both live and branded content playback.
                </p>

                <div className="pt-4">
                  <p className="text-sm text-muted-foreground">
                    Total solution value: SAR 260,000–315,000
                  </p>
                </div>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={technicalImage} 
                  alt="LED Cube Technical Specifications"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Execution & Installation Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                From Design to{" "}
                <span className="font-medium">Installation.</span>
              </h2>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                BrandMynd's engineering and production teams managed the full installation process — from structural rigging and alignment to LED calibration and visual testing.
              </p>

              <p className="text-xl text-muted-foreground leading-relaxed mt-4">
                Every phase was executed under strict safety and precision standards to ensure visual symmetry and long-term reliability.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={executionImage} 
                  alt="LED Installation Process"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={installationImage} 
                  alt="Final LED Testing and Adjustment"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden group order-2 lg:order-1">
                <img 
                  src={impactImage} 
                  alt="Body Masters Gym with Active LED Cube"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-6 animate-fade-in order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light">
                  The{" "}
                  <span className="font-medium">Result.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The LED cube transformed Body Masters' gym floor into a digital centerpiece — amplifying energy, brand presence, and customer engagement.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  It stands as a benchmark for modern in-space display integration, merging functionality with design.
                </p>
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

export default BodyMastersProject;
