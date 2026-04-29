import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import SEO from "@/components/SEO";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/what-we-do-hero.jpg";
import viaImage from "@/assets/project-via.jpg";
import overDopeImage from "@/assets/project-overdope.jpg";
import bodyMastersImage from "@/assets/bodymasters-hero.jpg";
import mideaBusImage from "@/assets/midea-bus-roadshow.jpg";
import pandoraPackagingImage from "@/assets/pandora-packaging.jpg";
import lgBoothImage from "@/assets/lg-exhibition-booth.jpg";
import aristonEventImage from "@/assets/ariston-anniversary-event.jpg";
import bodyMastersWebsiteImage from "@/assets/bodymasters-website.jpg";

// Client logos
import client1 from "@/assets/client-1.png";
import client2 from "@/assets/client-2.png";
import client3 from "@/assets/client-3.png";
import client4 from "@/assets/client-4.png";
import client5 from "@/assets/client-5.png";
import client6 from "@/assets/client-6.png";
import client7 from "@/assets/client-7.png";
import client8 from "@/assets/client-8.png";
import clientUps from "@/assets/client-ups.png";
import clientAirfrance from "@/assets/client-airfrance.png";
import clientBupa from "@/assets/client-bupa.png";
import clientCitibank from "@/assets/client-citibank.png";
import clientGoodyear from "@/assets/client-goodyear.png";
import clientHuawei from "@/assets/client-huawei.png";
import clientMastercard from "@/assets/client-mastercard.png";
import clientStc from "@/assets/client-stc.png";

const WhatWeDo = () => {
  const capabilities = [
    {
      title: "Brand",
      description: "We craft brand identities that resonate—from strategy and naming to visual systems and comprehensive guidelines that ensure consistency across every touchpoint.",
      link: "/brand-creation"
    },
    {
      title: "Campaigns",
      description: "Integrated creative campaigns that cut through the noise—combining compelling storytelling, content production, social media, and PR to drive meaningful engagement.",
      link: "/campaigns"
    },
    {
      title: "Film Production",
      description: "We produce films that move audiences and define brands—from concept development through post-production, delivering cinematic content that captivates.",
      link: "/what-we-do/film-production"
    },
    {
      title: "Experiential",
      description: "Immersive brand experiences that create lasting impressions—including events, activations, and custom roadshow solutions that bring your brand to life.",
      link: "/experiential"
    },
    {
      title: "Corporate Events",
      description: "Strategic, immersive experiences for brands and business leaders—from product launches and conferences to gala dinners and team-building events.",
      link: "/what-we-do/corporate-events"
    },
    {
      title: "Exhibitions & Displays",
      description: "We design and build exhibition booths and branded displays that turn ideas into immersive spaces—maximizing impact at trade shows and events.",
      link: "/exhibitions-and-displays"
    },
    {
      title: "Screens & Displays",
      description: "LED display systems designed to captivate and perform—from indoor installations to outdoor spectaculars, with full technical support and maintenance.",
      link: "/what-we-do/screens-and-displays"
    },
    {
      title: "Digital",
      description: "Web design and development, interactive experiences, and data-driven performance marketing that connects brands with their audiences online.",
      link: "/digital"
    }
  ];

  const showcaseProjects = [
    {
      client: "VIA",
      project: "Global Home Appliances Brand",
      image: viaImage,
      link: "/projects/via"
    },
    {
      client: "OverDope",
      project: "Street Fashion Brand",
      image: overDopeImage,
      link: "/projects/overdope"
    },
    {
      client: "Body Masters",
      project: "Immersive LED Cube Installation",
      image: bodyMastersImage,
      link: "/projects/bodymasters"
    },
    {
      client: "Midea",
      project: "Bus Roadshow Campaign",
      image: mideaBusImage,
      link: "#"
    },
    {
      client: "Pandora",
      project: "Packaging Production",
      image: pandoraPackagingImage,
      link: "#"
    },
    {
      client: "LG",
      project: "Exhibition Booth Design",
      image: lgBoothImage,
      link: "#"
    },
    {
      client: "Ariston",
      project: "30th Anniversary Corporate Event",
      image: aristonEventImage,
      link: "/projects/ariston"
    },
    {
      client: "Body Masters",
      project: "Fitness Brand Website Design",
      image: bodyMastersWebsiteImage,
      link: "#"
    }
  ];

  const clients = [
    { name: "Kempinski", logo: client1 },
    { name: "Mercedes-Benz", logo: client2 },
    { name: "Dior", logo: client3 },
    { name: "Ford", logo: client4 },
    { name: "Omega", logo: client5 },
    { name: "Pandora", logo: client6 },
    { name: "Ariston", logo: client7 },
    { name: "The Body Shop", logo: client8 },
    { name: "UPS", logo: clientUps },
    { name: "Air France", logo: clientAirfrance },
    { name: "Bupa", logo: clientBupa },
    { name: "Citibank", logo: clientCitibank },
    { name: "Goodyear", logo: clientGoodyear },
    { name: "Huawei", logo: clientHuawei },
    { name: "Mastercard", logo: clientMastercard },
    { name: "STC", logo: clientStc }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="What We Do"
        description="Strategy to execution, all under one roof. From brand creation to full-scale campaigns and immersive experiences."
        canonical="/what-we-do"
        keywords="brand services, marketing services, branding, campaigns, experiential, digital, exhibitions, corporate events"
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Strategy to execution,{" "}
              <span className="font-medium">all under one roof.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-light">
              From brand creation to full-scale campaigns and immersive experiences.
            </p>
          </div>
        </section>
      </div>

      <main>
        {/* Client Logos Section */}
        <section className="py-16 px-6 border-y border-border bg-secondary/20">
          <div className="container max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light mb-3">
                Trusted by leading brands.
              </h2>
              <p className="text-muted-foreground text-base">
                We're proud to work with some of the world's most recognized companies.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
              {clients.map((client, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-center h-32 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                >
                  <img 
                    src={client.logo} 
                    alt={client.name} 
                    className="max-h-24 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 px-6">
          <div className="container max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Our Services
            </h2>
            
            <div className="space-y-0 divide-y divide-border">
              {capabilities.map((capability, index) => (
                <Link
                  key={index}
                  to={capability.link}
                  className="group flex flex-col md:flex-row md:items-start gap-4 md:gap-8 py-8 hover:bg-secondary/30 transition-colors px-4 -mx-4"
                >
                  <h3 className="text-2xl md:text-3xl font-medium text-foreground md:w-1/3 flex-shrink-0 group-hover:text-primary transition-colors">
                    {capability.title}
                  </h3>
                  <div className="md:w-2/3 flex items-center justify-between gap-4">
                    <p className="text-muted-foreground text-base leading-relaxed">
                      {capability.description}
                    </p>
                    <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Work Showcase Grid */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Work that shapes markets
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {showcaseProjects.map((project, index) => (
                <Link
                  key={index}
                  to={project.link}
                  className="relative aspect-[4/3] rounded-sm overflow-hidden group cursor-pointer hover-lift"
                >
                  <img 
                    src={project.image} 
                    alt={`${project.client} - ${project.project}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <div className="text-left">
                      <p className="text-sm text-white/80 mb-1 font-medium">
                        {project.client}
                      </p>
                      <h3 className="text-xl font-medium text-white">
                        {project.project}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTABanner />
        <Footer />
      </main>
    </div>
  );
};

export default WhatWeDo;
