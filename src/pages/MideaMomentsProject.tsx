import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Link } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Users, TrendingUp, Heart, Award } from "lucide-react";
import heroImage from "@/assets/midea-bus-riyadh-new.jpg";
import transformationImage from "@/assets/midea-bus-family.jpg";
import interiorImage from "@/assets/midea-interior-experience.jpg";
import engagementImage from "@/assets/midea-engagement-activities.jpg";
import digitalImage from "@/assets/midea-digital-amplification.jpg";
import resultsImage from "@/assets/midea-results-impact.jpg";

const MideaMomentsProject = () => {
  const keyMetrics = [
    { value: "40 Days", label: "Campaign Duration", icon: Calendar },
    { value: "8,000+", label: "In-Person Visitors", icon: Users },
    { value: "13,270", label: "Total Registrations", icon: Award },
    { value: "2.1M+", label: "Digital Reach", icon: TrendingUp },
    { value: "6.8M+", label: "Total Impressions", icon: Heart },
    { value: "3.4M+", label: "Video Views", icon: TrendingUp }
  ];

  const locations = [
    { name: "UWalk Mall", period: "Feb 19 - Mar 1" },
    { name: "Panorama Mall", period: "Mar 5 - Mar 15" },
    { name: "AlHamra Mall", period: "Mar 19 - Mar 29" },
    { name: "Special Events", period: "Ramadan & Eid" }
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
              alt="Midea Moments Roadshow" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="container max-w-6xl relative z-10 animate-fade-in">
            {/* Breadcrumb */}
            <nav className="text-sm text-white/60 mb-6 font-light">
              <Link to="/" className="hover:text-white/80 transition-colors">Home</Link>
              <span className="mx-2">→</span>
              <Link to="/experiential" className="hover:text-white/80 transition-colors">Experiential</Link>
              <span className="mx-2">→</span>
              <span className="text-white/90">Midea Moments Roadshow</span>
            </nav>

            <Link to="/experiential" className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-8 group">
              <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
              Back to Experiential
            </Link>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
              Midea Moments Roadshow —{" "}
              <span className="font-medium">A Journey of Engagement.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl font-light leading-relaxed">
              Turning mobility into meaningful brand connections across Riyadh.
            </p>
          </div>
        </section>
      </div>

      <main>
        {/* Campaign Overview */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Campaign{" "}
                <span className="font-medium">Overview.</span>
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                The Midea Moments Roadshow transformed brand experience into movement — a fully equipped kitchen bus that toured Riyadh's top public destinations from Founding Day to Eid.
              </p>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                With live chef demonstrations, interactive games, influencer appearances, and digital amplification, the campaign connected Midea with thousands of families and cooking enthusiasts.
              </p>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8 mt-16">
              {keyMetrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <div 
                    key={index}
                    className="text-center p-6 bg-gradient-to-br from-[#0066CC]/5 to-transparent rounded-sm hover-lift"
                  >
                    <Icon className="w-8 h-8 text-primary mx-auto mb-4" />
                    <div className="text-3xl md:text-4xl font-light text-primary mb-2">
                      {metric.value}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Concept & Execution */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  Designing a brand{" "}
                  <span className="font-medium">on wheels.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  From concept to activation, BrandMynd transformed an ordinary bus into an immersive Midea kitchen experience.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The design featured full interior and exterior branding, smart product zones, and digital screens that showcased Midea's latest kitchen innovations.
                </p>

                <div className="space-y-4 pt-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium mb-1">Tour Locations</p>
                      <div className="space-y-2">
                        {locations.map((location, idx) => (
                          <p key={idx} className="text-sm text-muted-foreground">
                            <span className="font-medium">{location.name}</span> — {location.period}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={transformationImage} 
                  alt="Bus Transformation"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Interior Experience */}
            <div className="relative aspect-[21/9] rounded-sm overflow-hidden group">
              <img 
                src={interiorImage} 
                alt="Interior Kitchen Experience"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-12">
                <h3 className="text-3xl md:text-4xl font-medium text-white mb-4">
                  Fully Equipped Mobile Kitchen
                </h3>
                <p className="text-white/90 text-lg max-w-2xl">
                  A complete culinary space featuring Midea's premium appliances, interactive product demos, and comfortable seating for cooking demonstrations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Engagement & Activities */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative aspect-video rounded-sm overflow-hidden group order-2 lg:order-1">
                <img 
                  src={engagementImage} 
                  alt="Engagement Activities"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="space-y-6 animate-fade-in order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-light">
                  Moments that{" "}
                  <span className="font-medium">moved people.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The campaign offered hands-on experiences including cooking demos, live influencer sessions, games like Spin the Wheel, and exclusive giveaways.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Each stop turned into a lively community event, with strong participation and local buzz amplified by digital storytelling.
                </p>

                <ul className="space-y-4 pt-4">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Live Cooking Demonstrations</p>
                      <p className="text-sm text-muted-foreground">Professional chefs showcasing Midea appliances</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Interactive Games & Prizes</p>
                      <p className="text-sm text-muted-foreground">Spin the Wheel and instant giveaways</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Influencer Collaborations</p>
                      <p className="text-sm text-muted-foreground">Top Saudi food and lifestyle creators</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mr-4 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Product Trial Zones</p>
                      <p className="text-sm text-muted-foreground">Hands-on experience with kitchen innovations</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Digital Amplification */}
        <section className="py-24 px-6 bg-gradient-to-br from-[#0066CC]/10 via-background to-background">
          <div className="container max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-light">
                  Driving awareness{" "}
                  <span className="font-medium">across platforms.</span>
                </h2>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A multi-platform digital campaign extended the roadshow's impact beyond physical reach.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Collaborations with top Saudi influencers and viral video campaigns generated over 6.8 million impressions and 3.4 million views across TikTok, Instagram, Snapchat, and YouTube.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="bg-card/50 p-6 rounded-sm">
                    <p className="text-3xl font-light text-primary mb-2">37</p>
                    <p className="text-sm text-muted-foreground">Media Outlets</p>
                  </div>
                  <div className="bg-card/50 p-6 rounded-sm">
                    <p className="text-3xl font-light text-primary mb-2">30%</p>
                    <p className="text-sm text-muted-foreground">Instagram Growth</p>
                  </div>
                  <div className="bg-card/50 p-6 rounded-sm">
                    <p className="text-3xl font-light text-primary mb-2">6.8M</p>
                    <p className="text-sm text-muted-foreground">Impressions</p>
                  </div>
                  <div className="bg-card/50 p-6 rounded-sm">
                    <p className="text-3xl font-light text-primary mb-2">3.4M</p>
                    <p className="text-sm text-muted-foreground">Video Views</p>
                  </div>
                </div>
              </div>

              <div className="relative aspect-video rounded-sm overflow-hidden group">
                <img 
                  src={digitalImage} 
                  alt="Digital Campaign Amplification"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Results & Impact */}
        <section className="py-24 px-6 bg-secondary/30">
          <div className="container max-w-7xl">
            <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-8">
                Results that{" "}
                <span className="font-medium">move.</span>
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                The campaign achieved remarkable engagement — driving over 13,000 participant sign-ups, a 25% sales increase in Riyadh, and a 30% boost in Instagram engagement.
              </p>
            </div>

            <div className="relative aspect-video rounded-sm overflow-hidden group mb-16">
              <img 
                src={resultsImage} 
                alt="Campaign Results and Impact"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-sm text-center">
                <div className="text-5xl font-light text-primary mb-4">25%</div>
                <p className="text-lg font-medium mb-2">Sales Increase</p>
                <p className="text-sm text-muted-foreground">
                  In Riyadh region during campaign period
                </p>
              </div>
              <div className="bg-card p-8 rounded-sm text-center">
                <div className="text-5xl font-light text-primary mb-4">13K+</div>
                <p className="text-lg font-medium mb-2">Registrations</p>
                <p className="text-sm text-muted-foreground">
                  Direct consumer sign-ups and database growth
                </p>
              </div>
              <div className="bg-card p-8 rounded-sm text-center">
                <div className="text-5xl font-light text-primary mb-4">2.1M</div>
                <p className="text-lg font-medium mb-2">Digital Reach</p>
                <p className="text-sm text-muted-foreground">
                  Across all social platforms and media coverage
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Client & Audience Feedback */}
        <section className="py-24 px-6 bg-background">
          <div className="container max-w-7xl">
            <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
              Loved by visitors{" "}
              <span className="font-medium">and the brand alike.</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-primary/5 to-transparent p-10 rounded-sm">
                <div className="text-primary mb-4">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-xl text-muted-foreground italic mb-6 leading-relaxed">
                  "The roadshow was a huge success, surpassing expectations in engagement and sales. BrandMynd delivered a campaign that truly brought our brand to life."
                </p>
                <p className="font-medium">— Midea Marketing Team</p>
                <p className="text-sm text-muted-foreground">Client Feedback</p>
              </div>

              <div className="bg-gradient-to-br from-secondary/50 to-transparent p-10 rounded-sm">
                <div className="text-primary mb-4">
                  <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-xl text-muted-foreground italic mb-6 leading-relaxed">
                  "Loved the interactive games and product demos. It gave me the chance to try Midea products hands-on before buying. The cooking show was amazing!"
                </p>
                <p className="font-medium">— Roadshow Visitor</p>
                <p className="text-sm text-muted-foreground">Customer Feedback</p>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="py-24 px-6 bg-gradient-to-br from-[#0066CC]/10 via-transparent to-transparent">
          <div className="container max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-light mb-8">
              A roadmap for{" "}
              <span className="font-medium">future engagement.</span>
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12">
              The Midea Moments Roadshow stands as a benchmark for experiential marketing in the region — proving how mobility, storytelling, and digital strategy can converge to create powerful brand experiences.
            </p>

            <Link to="/experiential">
              <Button size="lg" className="group">
                Back to Experiential Work
                <ArrowLeft className="ml-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
              </Button>
            </Link>
          </div>
        </section>

        <CTABanner />
        <Footer />
      </main>
    </div>
  );
};

export default MideaMomentsProject;