import { Link } from "react-router-dom";
import { Lightbulb, Zap, Globe2, Award } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import heroImage from "@/assets/who-we-are-hero.jpg";
import aboutImage from "@/assets/who-we-are-about.jpg";
import globalOfficesImage from "@/assets/global-locations-skyline.png";

import cultureImage from "@/assets/who-we-are-culture.jpg";
import leader1 from "@/assets/leader-1.jpg";
import leader2 from "@/assets/leader-2.jpg";
import leader3 from "@/assets/leader-3.jpg";
import leader4 from "@/assets/leader-4.jpg";
import leader5 from "@/assets/leader-5.jpg";
import leader6 from "@/assets/leader-6.jpg";
import client1 from "@/assets/client-1.png";
import client2 from "@/assets/client-2.png";
import client3 from "@/assets/client-3.png";
import client4 from "@/assets/client-4.png";
import client5 from "@/assets/client-5.png";
import client6 from "@/assets/client-6.png";
import client7 from "@/assets/client-7.png";
import client8 from "@/assets/client-8.png";

const WhoWeAre = () => {
  const offices = [
    "Riyadh", "Jeddah", "Dubai", "Bahrain", "Cairo",
    "London", "Beirut", "Istanbul", "Doha", "Kerala"
  ];

  const approaches = [
    {
      icon: Lightbulb,
      title: "Strategy-Led",
      description: "Every decision rooted in research and brand intelligence."
    },
    {
      icon: Zap,
      title: "Integrated Execution",
      description: "Creative, media, and production working as one."
    },
    {
      icon: Globe2,
      title: "Global Craft",
      description: "Multinational quality applied with local cultural relevance."
    }
  ];

  const leaders = [
    {
      image: leader1,
      name: "Khalid Al-Rahman",
      title: "Founder & CEO",
      bio: "Leading BrandMynd's vision across 10 global markets with 20+ years in brand strategy."
    },
    {
      image: leader2,
      name: "Sarah Mitchell",
      title: "Chief Creative Officer",
      bio: "Award-winning creative director shaping campaigns for Fortune 500 brands globally."
    },
    {
      image: leader3,
      name: "Marcus Weber",
      title: "Strategy Director",
      bio: "Former McKinsey consultant driving data-led brand positioning across industries."
    },
    {
      image: leader4,
      name: "Li Zhang",
      title: "Head of Operations",
      bio: "Orchestrating seamless execution across BrandMynd's international network."
    },
    {
      image: leader5,
      name: "Amira Hassan",
      title: "Director of Client Services",
      bio: "Building lasting client partnerships with 15+ years in brand communications."
    },
    {
      image: leader6,
      name: "Thomas Laurent",
      title: "Digital Director",
      bio: "Spearheading digital transformation and innovation across all client engagements."
    }
  ];

  const clients = [
    { logo: client1, alt: "Client 1" },
    { logo: client2, alt: "Client 2" },
    { logo: client3, alt: "Client 3" },
    { logo: client4, alt: "Client 4" },
    { logo: client5, alt: "Client 5" },
    { logo: client6, alt: "Client 6" },
    { logo: client7, alt: "Client 7" },
    { logo: client8, alt: "Client 8" },
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Who We Are"
        description="A collective of strategists, creatives, and makers shaping brand experiences across industries and continents. 10 markets, one vision."
        canonical="/who-we-are"
        keywords="about BrandMynd, marketing agency, brand agency, global agency, creative agency, MENA agency"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 py-20">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            We build brands that{" "}
            <span className="font-medium">compete globally.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light">
            A collective of strategists, creatives, and makers shaping brand experiences across industries and continents.
          </p>
        </div>
      </section>

      {/* About BrandMynd Section */}
      <section className="py-24 px-6">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                A global view with{" "}
                <span className="font-medium text-primary">local insight.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                BrandMynd is a full-service branding, media, and experiential agency that partners with leading and emerging brands to create meaningful impact.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With offices in 10 countries, we combine global perspective with regional understanding — delivering strategy, design, communication, and production under one roof.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[500px]">
              <img 
                src={aboutImage}
                alt="BrandMynd team collaboration"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              <span className="font-medium text-primary">10 markets.</span> One vision.
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our network spans MENA, Europe, and Asia — enabling seamless project delivery and cultural fluency.
            </p>
          </div>

          <div className="relative h-[300px] md:h-[400px] mb-12">
            <img 
              src={globalOfficesImage}
              alt="Global office locations skyline illustration"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {offices.map((office, index) => (
              <div 
                key={index}
                className="text-center p-4 bg-background rounded-lg border border-border hover:border-primary transition-colors"
              >
                <span className="text-lg font-medium">{office}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-24 px-6">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              <span className="font-medium">Clarity.</span> Craft.{" "}
              <span className="font-medium">Consistency.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our process blends strategy, creativity, and execution. Every project begins with insight — and ends with measurable results.
            </p>
            <p className="text-sm text-muted-foreground mt-2 italic">
              We call it: from brief to impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {approaches.map((approach, index) => {
              const Icon = approach.icon;
              return (
                <div 
                  key={index}
                  className="text-center p-8 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-medium mb-4">{approach.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Leadership & Team Section */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              <span className="font-medium text-primary">Leadership.</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Driven by experience, united by vision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-lg aspect-square">
                  <img 
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <h3 className="text-xl font-medium mb-2">{leader.name}</h3>
                <p className="text-sm text-primary mb-3">{leader.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-24 px-6">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              <span className="font-medium text-primary">Recognition</span> & Results.
            </h2>
            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Our work speaks through outcomes — and the brands that trust us.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From international design awards to regional campaign excellence, BrandMynd's work continues to shape brands and conversations.
            </p>
          </div>

          {/* Award Icons Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className="flex flex-col items-center justify-center p-8 bg-secondary/20 rounded-lg hover:bg-secondary/30 transition-colors"
              >
                <Award className="w-12 h-12 text-primary mb-4" strokeWidth={1.5} />
                <p className="text-sm font-medium text-center">Excellence Award</p>
                <p className="text-xs text-muted-foreground mt-1">202{i}</p>
              </div>
            ))}
          </div>

          {/* Client Logos Grid */}
          <div className="border-t border-border pt-16">
            <h3 className="text-3xl md:text-4xl font-light text-center mb-12">
              Trusted by <span className="font-medium text-primary">leading brands.</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {clients.map((client, index) => (
              <div 
                  key={index}
                  className="flex items-center justify-center p-6 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
                >
                  <img 
                    src={client.logo}
                    alt={client.alt}
                    className="max-w-full h-24 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 px-6">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] md:h-[500px]">
              <img 
                src={cultureImage}
                alt="Life at BrandMynd"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                Life at{" "}
                <span className="font-medium text-primary">BrandMynd.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We believe creativity thrives in an environment of trust, collaboration, and curiosity. Our teams across 10 countries share one culture — built on respect, learning, and the drive to create meaningful work.
              </p>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                asChild
              >
                <Link to="/careers">Join the Family</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default WhoWeAre;
