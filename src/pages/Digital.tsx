import { Button } from "@/components/ui/button";
import { Globe, Sparkles, ShoppingCart, BarChart, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import heroImage from "@/assets/digital-hero.jpg";
import whyMattersImage from "@/assets/digital-why-matters.jpg";
import digitalWork1 from "@/assets/digital-work-1.jpg";
import digitalWork2 from "@/assets/digital-work-2.jpg";
import digitalWork3 from "@/assets/digital-work-3.jpg";
import digitalWork4 from "@/assets/digital-work-4.jpg";
import digitalWork5 from "@/assets/digital-work-5.jpg";
import digitalWork6 from "@/assets/digital-work-6.jpg";

const Digital = () => {
  const capabilities = [
    {
      title: "Web Design & Development",
      description: "Modern, responsive websites built for performance and impact.",
      icon: Globe
    },
    {
      title: "Interactive Experiences",
      description: "Immersive digital storytelling and engagement platforms.",
      icon: Sparkles
    },
    {
      title: "E-commerce & Product Sites",
      description: "Scalable solutions that convert audiences into customers.",
      icon: ShoppingCart
    },
    {
      title: "Analytics & Performance Tracking",
      description: "Real-time data dashboards, insights, and optimization.",
      icon: BarChart
    },
    {
      title: "Digital Transformation Consulting",
      description: "Aligning brand, technology, and growth strategies.",
      icon: TrendingUp
    }
  ];

  const showcaseWork = [
    {
      client: "Modern Enterprise",
      project: "Responsive Web Platform",
      image: digitalWork1
    },
    {
      client: "Creative Studio",
      project: "Interactive Experience Portal",
      image: digitalWork2
    },
    {
      client: "Retail Solutions",
      project: "E-commerce Platform",
      image: digitalWork3
    },
    {
      client: "Data Analytics Co",
      project: "Performance Dashboard",
      image: digitalWork4
    },
    {
      client: "Global Strategy Firm",
      project: "Digital Transformation System",
      image: digitalWork5
    },
    {
      client: "Innovation Labs",
      project: "Brand Digital Ecosystem",
      image: digitalWork6
    }
  ];

  const proofPoints = [
    {
      stat: "+60%",
      description: "site engagement for leading brand."
    },
    {
      stat: "40+",
      description: "digital platforms across 10 industries."
    },
    {
      stat: "3.5x",
      description: "ROI on optimized campaigns."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Digital Services"
        description="Digital experiences that perform. Web design, interactive experiences, e-commerce, and analytics that drive measurable results."
        canonical="/digital"
        keywords="web design, digital marketing, e-commerce, web development, analytics, digital transformation"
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
              <span className="text-white/90">Digital</span>
            </nav>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Digital experiences that{" "}
              <span className="font-medium">perform.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-light">
              From web to analytics, we design and build digital ecosystems that drive measurable results.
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
                  Where creativity meets <span className="font-medium">technology.</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Digital isn't just design — it's experience, engagement, and performance combined. From websites to analytics dashboards, BrandMynd delivers digital ecosystems that merge creativity with conversion. We create interactive platforms that turn audiences into active participants and data into actionable insight.
                </p>
              </div>
              
              <div className="relative aspect-video rounded-sm overflow-hidden">
                <img 
                  src={whyMattersImage} 
                  alt="Digital experiences and technology solutions"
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
              Our Digital <span className="font-medium">Capabilities</span>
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
              Digital Work That <span className="font-medium">Delivers</span>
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
              From engagement to <span className="font-medium">conversion</span>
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
              Let's build your next digital experience.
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

export default Digital;
