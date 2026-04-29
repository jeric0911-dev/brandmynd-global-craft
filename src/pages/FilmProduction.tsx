import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Video, Film, Clapperboard, Camera, Lightbulb, Target } from "lucide-react";
import SEO from "@/components/SEO";
import heroImage from "@/assets/film-hero.jpg";

const FilmProduction = () => {
  const capabilities = [
    {
      icon: Film,
      title: "Brand Films",
      description: "Cinematic storytelling that defines brand identity and builds emotional connection."
    },
    {
      icon: Video,
      title: "Commercials",
      description: "High-impact advertising content crafted to capture attention and drive action."
    },
    {
      icon: Clapperboard,
      title: "Documentaries",
      description: "Authentic narratives that explore culture, legacy, and human stories."
    },
    {
      icon: Camera,
      title: "Digital Content",
      description: "Platform-optimized video designed for social, web, and mobile audiences."
    },
    {
      icon: Lightbulb,
      title: "Creative Direction",
      description: "Visual strategy and concept development from script to final edit."
    },
    {
      icon: Target,
      title: "Full Production Services",
      description: "End-to-end execution including casting, crew, equipment, and post-production."
    }
  ];

  const process = [
    {
      number: "01",
      title: "Concept & Script",
      description: "We begin with strategy and storytelling — defining the message, tone, and creative direction."
    },
    {
      number: "02",
      title: "Pre-Production",
      description: "From casting and location scouting to storyboarding and scheduling, every detail is planned."
    },
    {
      number: "03",
      title: "Production",
      description: "Our experienced crew captures your story with cinematic precision and creative excellence."
    },
    {
      number: "04",
      title: "Post-Production",
      description: "Editing, color grading, sound design, and visual effects bring your film to life."
    }
  ];

  const deliverables = [
    "Concept development and scriptwriting",
    "Storyboarding and visual planning",
    "Full crew and equipment coordination",
    "On-location and studio filming",
    "Professional editing and color grading",
    "Sound design and music composition",
    "Final delivery in multiple formats and platforms"
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Film Production"
        description="Storytelling crafted through motion. From concept to final cut, we produce films that move audiences and define brands."
        canonical="/what-we-do/film-production"
        keywords="film production, video production, commercials, brand films, documentaries, content production"
      />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Film Production" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
          {/* Breadcrumb */}
          <nav className="text-sm text-white/60 mb-6 font-light">
            <a href="/" className="hover:text-white/80 transition-colors">Home</a>
            <span className="mx-2">→</span>
            <a href="/what-we-do" className="hover:text-white/80 transition-colors">What We Do</a>
            <span className="mx-2">→</span>
            <span className="text-white/90">Film Production</span>
          </nav>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            Storytelling crafted{" "}
            <span className="font-medium">through motion.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light">
            From concept to final cut, BrandMynd produces films that move audiences and define brands.
          </p>
        </div>
      </section>

      <main>
        {/* Why It Matters Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Film is where brands{" "}
                <span className="font-medium">become memorable.</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                In a world saturated with content, film production remains the most powerful medium to tell stories that resonate, inspire, and endure.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                BrandMynd combines creative vision with technical excellence — producing cinematic work that elevates brands, engages audiences, and delivers measurable results across commercials, brand films, documentaries, and digital content.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Our Film Production <span className="font-medium">Capabilities</span>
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

        {/* Process Section */}
        <section className="py-24 px-6">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              From concept{" "}
              <span className="font-medium">to final cut.</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {process.map((step, index) => (
                <div 
                  key={index}
                  className="p-8 border border-border rounded-sm hover-lift"
                >
                  <div className="text-4xl font-light text-primary/40 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-medium mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Full-Service Production Section */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-light mb-8">
                  Full-service production,{" "}
                  <span className="font-medium">crafted in-house.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Our in-house creative and production teams work seamlessly from ideation through delivery — ensuring creative consistency, efficiency, and quality at every stage.
                </p>

                <div className="space-y-3">
                  {deliverables.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-muted-foreground">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden">
                <img 
                  src={heroImage} 
                  alt="Film production process" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-8">
              Ready to tell{" "}
              <span className="font-medium">your story?</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Whether you're launching a product, building brand awareness, or documenting your legacy — BrandMynd brings creative vision and production excellence to every frame.
            </p>

            <Button size="lg" asChild>
              <Link to="/contact">
                Start Your Film Project
              </Link>
            </Button>
          </div>
        </section>

        <CTABanner />
        <Footer />
      </main>
    </div>
  );
};

export default FilmProduction;
