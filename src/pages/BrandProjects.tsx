import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Link } from "react-router-dom";
import { Search, Target, Palette, FileText } from "lucide-react";
import heroImage from "@/assets/brand-projects-hero.jpg";
import viaImage from "@/assets/project-via.jpg";
import safriyatImage from "@/assets/project-safriyat.jpg";
import sahertuImage from "@/assets/project-sahertu.jpg";
import gymrogueImage from "@/assets/gymrogue-hero.jpg";
import qootiImage from "@/assets/project-qooti.jpg";
import almumayazImage from "@/assets/project-almumayaz.jpg";
import greentrayImage from "@/assets/project-greentray.jpg";
import overDopeImage from "@/assets/project-overdope.jpg";
import umbralImage from "@/assets/project-umbral.jpg";
import processImage from "@/assets/brand-process.jpg";

const BrandProjects = () => {
  const projects = [
    {
      id: "via",
      client: "VIA",
      title: "Global Home Appliances Brand",
      description: "BrandMynd developed VIA from the ground up — defining its strategy, visual identity, tone of voice, and full brand system. The result is a global home appliances brand that stands for innovation, inclusivity, and simplicity.",
      image: viaImage,
    },
    {
      id: "safriyat",
      client: "Safriyat",
      title: "Travel Management Company",
      description: "BrandMynd developed Safriyat's entire brand ecosystem — from strategy and identity to digital assets, collaterals, and online booking UX. A new face of travel designed around simplicity, reliability, and experience.",
      image: safriyatImage,
    },
    {
      id: "sahertu",
      client: "Sahertu",
      title: "Premium Restaurant in Jeddah",
      description: "BrandMynd developed Sahertu's full identity system, brand applications, and interior mood — combining traditional Arabic elegance with modern design. The result is a refined, sensory dining brand crafted for Jeddah's luxury scene.",
      image: sahertuImage,
    },
    {
      id: "umbral",
      client: "UMBRAL",
      title: "Luxury Jewelry Brand",
      description: "From strategy to identity, BrandMynd shaped UMBRAL into a symbol of enduring sophistication. A luxury jewelry brand defined by balance, light, and refined femininity.",
      image: umbralImage,
    },
    {
      id: "gymrogue",
      client: "GymRogue",
      title: "American Gym Apparel Brand",
      description: "BrandMynd created the complete GymRogue brand — from positioning and identity to tone and digital presence. Designed for the relentless athlete, GymRogue embodies power, precision, and rebellion.",
      image: gymrogueImage,
    },
    {
      id: "overdope",
      client: "OverDope",
      title: "Street Fashion Brand",
      description: "BrandMynd developed the full OverDope brand from strategy and storytelling to identity and apparel direction. A raw, confident streetwear label built for the expressive generation — where attitude meets design.",
      image: overDopeImage,
    },
    {
      id: "qooti",
      client: "Qooti",
      title: "Complete rebrand from identity to packaging",
      description: "We redefined Qooti's brand from the ground up — creating a new identity, packaging system, and brand guidelines that reflect modern Saudi food production excellence.",
      image: qootiImage,
    },
    {
      id: "almumayaz",
      client: "AlMumayaz",
      title: "Strategic identity development for a growing retail brand",
      description: "A comprehensive rebrand for AlMumayaz — aligning its visual identity with its expansion strategy and consumer positioning across multiple Saudi cities.",
      image: almumayazImage,
    },
    {
      id: "greentray",
      client: "Greentray",
      title: "Clean, minimalist identity and packaging design",
      description: "A modern, minimalist identity system for Greentray — focused on sustainability, clarity, and strong shelf presence.",
      image: greentrayImage,
    },
  ];

  const processSteps = [
    {
      icon: Search,
      title: "Discovery & Research",
      description: "Understanding market and audience.",
    },
    {
      icon: Target,
      title: "Strategy & Positioning",
      description: "Defining purpose and differentiation.",
    },
    {
      icon: Palette,
      title: "Identity Design",
      description: "Crafting logos, systems, and visual language.",
    },
    {
      icon: FileText,
      title: "Guidelines & Rollout",
      description: "Delivering scalable brand assets for long-term success.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Brand development workspace" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="container max-w-4xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            From vision to identity.
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
            A look at some of our latest branding projects — from strategy and design to full brand guideline delivery.
          </p>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-light mb-16 text-foreground">
            Recent Brand Work.
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {projects.map((project) => (
              <Card 
                key={project.id}
                className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={`${project.client} project`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="p-8">
                  <p className="text-sm font-medium text-primary mb-2">
                    {project.client}
                  </p>
                  <h3 className="text-2xl font-medium mb-4 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    asChild
                  >
                    <Link to={`/projects/${project.id}`}>View Project</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6 text-foreground">
              Our Approach to Branding.
            </h2>
            <p className="text-xl text-muted-foreground font-light">
              Every brand we build starts with insight and ends with clarity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-medium mb-2 text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
            <img 
              src={processImage} 
              alt="Brand guideline process"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default BrandProjects;
