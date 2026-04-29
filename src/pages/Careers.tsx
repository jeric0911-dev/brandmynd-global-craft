import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTABanner from "@/components/CTABanner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Globe, TrendingUp, Users, Laptop, MapPin, GraduationCap, Heart, Building } from "lucide-react";
import careersHero from "@/assets/careers-hero.jpg";
import careersCulture from "@/assets/careers-culture.jpg";

const Careers = () => {
  const openRoles = [
    {
      id: 1,
      slug: "senior-brand-strategist",
      title: "Senior Brand Strategist",
      location: "Dubai, UAE",
      department: "Brand Creation",
      type: "Full-time"
    },
    {
      id: 2,
      slug: "creative-director",
      title: "Creative Director",
      location: "Riyadh, Saudi Arabia",
      department: "Campaigns",
      type: "Full-time"
    },
    {
      id: 3,
      slug: "digital-experience-designer",
      title: "Digital Experience Designer",
      location: "Dubai, UAE",
      department: "Digital",
      type: "Full-time"
    },
    {
      id: 4,
      slug: "media-planner",
      title: "Media Planner",
      location: "Cairo, Egypt",
      department: "Media",
      type: "Full-time"
    },
    {
      id: 5,
      slug: "experiential-producer",
      title: "Experiential Producer",
      location: "Multiple Locations",
      department: "Experiential",
      type: "Full-time"
    },
    {
      id: 6,
      slug: "account-director",
      title: "Account Director",
      location: "Dubai, UAE",
      department: "Client Services",
      type: "Full-time"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={careersHero} 
            alt="BrandMynd creative studio environment" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            Where bold ideas and{" "}
            <span className="font-medium">bright minds meet.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light">
            A global team of thinkers, makers, and doers shaping brands that compete worldwide.
          </p>
        </div>
      </section>

      {/* Culture Statement */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-light mb-6 leading-tight">
                A culture built on creativity,{" "}
                <span className="font-medium">respect, and growth.</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our culture is driven by curiosity and collaboration. We value clarity, craft, and momentum — and we build teams that think beyond trends to create work that moves markets.
              </p>
            </div>
            
            <div className="animate-fade-in">
              <img 
                src={careersCulture} 
                alt="Creative team collaboration at BrandMynd" 
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What It's Like */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
            What it's like at <span className="font-medium">BrandMynd.</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="animate-fade-in">
              <CardHeader>
                <Lightbulb className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>Creative Freedom</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Ideas matter more than titles. We empower every team member to contribute, challenge, and shape the work.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <Globe className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>Global Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Work across 10 offices and diverse markets, collaborating with talent from around the world.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <TrendingUp className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>Growth & Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Every project is a chance to evolve. We invest in your development and celebrate your progress.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="animate-fade-in">
              <CardHeader>
                <Users className="w-12 h-12 mb-4 text-primary" />
                <CardTitle>Respectful Environment</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Great work comes from great energy. We foster a culture of respect, support, and shared ambition.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Perks & Benefits */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-light mb-16 text-center">
            What <span className="font-medium">you'll get.</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 animate-fade-in">
              <Laptop className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Flexible Hybrid Work</h3>
                <p className="text-muted-foreground text-sm">Balance studio collaboration with remote flexibility</p>
              </div>
            </div>

            <div className="flex items-start gap-4 animate-fade-in">
              <MapPin className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Global Exposure</h3>
                <p className="text-muted-foreground text-sm">Work on international campaigns and cross-market projects</p>
              </div>
            </div>

            <div className="flex items-start gap-4 animate-fade-in">
              <GraduationCap className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Skill Development</h3>
                <p className="text-muted-foreground text-sm">Continuous learning opportunities and mentorship</p>
              </div>
            </div>

            <div className="flex items-start gap-4 animate-fade-in">
              <Heart className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Inclusive Culture</h3>
                <p className="text-muted-foreground text-sm">Diverse teams and perspectives drive better work</p>
              </div>
            </div>

            <div className="flex items-start gap-4 animate-fade-in">
              <Building className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Creative Studios</h3>
                <p className="text-muted-foreground text-sm">State-of-the-art workspaces designed for collaboration</p>
              </div>
            </div>

            <div className="flex items-start gap-4 animate-fade-in">
              <TrendingUp className="w-8 h-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-medium mb-2">Career Growth</h3>
                <p className="text-muted-foreground text-sm">Clear pathways and opportunities for advancement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-24 px-6 bg-secondary/30">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Open <span className="font-medium">roles.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select a role to view details and apply.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {openRoles.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow animate-fade-in">
                <CardHeader>
                  <CardTitle className="text-2xl">{job.title}</CardTitle>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-2">
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span>{job.type}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link to={`/careers/${job.slug}`}>
                    <Button className="w-full">
                      View & Apply
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
};

export default Careers;
