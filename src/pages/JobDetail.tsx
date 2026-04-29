import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, MapPin, Clock, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Job data - in production, this would come from a CMS
const jobsData: Record<string, any> = {
  "senior-brand-strategist": {
    title: "Senior Brand Strategist",
    department: "Brand Creation",
    location: "Dubai, UAE",
    type: "Full-time",
    about: "We're looking for a strategic thinker who can transform market insights into powerful brand narratives. You'll lead positioning work for global clients, working across our 10-office network to create brands that compete at the highest level.",
    responsibilities: [
      "Lead brand strategy projects from research to implementation",
      "Develop positioning frameworks and brand architectures",
      "Conduct competitive analysis and market research",
      "Present strategic recommendations to C-level clients",
      "Mentor junior strategists and collaborate cross-functionally",
      "Define brand voice, messaging, and communication guidelines",
      "Partner with creative teams to ensure strategic alignment",
      "Track brand performance and optimize strategy over time"
    ],
    requirements: [
      "7+ years of brand strategy experience in agency or consultancy",
      "Proven track record of successful brand launches and repositioning",
      "Deep understanding of consumer behavior and market dynamics",
      "Excellent presentation and stakeholder management skills",
      "Experience working with global or regional brands",
      "Strong analytical and research capabilities",
      "Bachelor's degree in Marketing, Business, or related field",
      "Fluency in English (Arabic is a plus)"
    ],
    niceToHave: [
      "MBA or advanced degree in related field",
      "Experience in Middle East or emerging markets",
      "Published thought leadership or speaking experience",
      "Proficiency in brand tracking and analytics tools"
    ],
    team: "You'll join our Brand Creation team, working alongside strategists, designers, and researchers across Dubai, Riyadh, Cairo, and beyond. We're a collaborative, high-performing team that values both independent thinking and collective excellence."
  },
  "creative-director": {
    title: "Creative Director",
    department: "Campaigns",
    location: "Riyadh, Saudi Arabia",
    type: "Full-time",
    about: "Lead the creative vision for integrated campaigns that move markets and shape culture. You'll oversee multidisciplinary teams, craft compelling narratives, and ensure every execution meets world-class standards.",
    responsibilities: [
      "Develop creative concepts for integrated campaigns",
      "Lead and mentor creative teams across disciplines",
      "Present creative work to clients and stakeholders",
      "Ensure brand consistency across all touchpoints",
      "Collaborate with strategy, production, and account teams",
      "Oversee quality control from concept to final execution",
      "Drive innovation in creative approaches and formats",
      "Manage multiple projects and deadlines simultaneously"
    ],
    requirements: [
      "10+ years in creative roles with 5+ years as Creative Director",
      "Portfolio demonstrating integrated campaign excellence",
      "Experience leading teams of 10+ creatives",
      "Strong conceptual thinking and storytelling ability",
      "Proficiency in Adobe Creative Suite and design principles",
      "Proven ability to present and sell creative ideas",
      "Bachelor's degree in Design, Advertising, or related field",
      "Fluency in English and Arabic"
    ],
    niceToHave: [
      "Award-winning work (Cannes, D&AD, One Show, etc.)",
      "Experience in Saudi market and cultural nuances",
      "Motion design or video production skills",
      "Understanding of digital and social platforms"
    ],
    team: "Our Campaigns team thrives on collaboration, bringing together art directors, copywriters, designers, and producers. You'll work across our regional offices to create campaigns that resonate locally and perform globally."
  },
  "digital-experience-designer": {
    title: "Digital Experience Designer",
    department: "Digital",
    location: "Dubai, UAE",
    type: "Full-time",
    about: "Craft digital experiences that merge beauty with performance. You'll design websites, platforms, and interactive experiences that engage audiences and drive business results.",
    responsibilities: [
      "Design responsive web and mobile experiences",
      "Create user flows, wireframes, and high-fidelity prototypes",
      "Conduct user research and usability testing",
      "Collaborate with developers to ensure design integrity",
      "Develop and maintain design systems and component libraries",
      "Present design concepts to clients and stakeholders",
      "Stay current with UX/UI trends and best practices",
      "Optimize designs based on analytics and user feedback"
    ],
    requirements: [
      "5+ years of digital design experience",
      "Strong portfolio showcasing web and mobile work",
      "Proficiency in Figma, Sketch, or similar tools",
      "Understanding of HTML/CSS and web development constraints",
      "Experience with design systems and atomic design principles",
      "Excellent visual design and typography skills",
      "Bachelor's degree in Design or related field",
      "Strong communication and presentation abilities"
    ],
    niceToHave: [
      "Experience with animation and micro-interactions",
      "Front-end development skills (React, Vue, etc.)",
      "Knowledge of accessibility standards (WCAG)",
      "Experience designing for Arabic/RTL interfaces"
    ],
    team: "Join our Digital team where designers, developers, and strategists collaborate to create exceptional digital products. We value craft, performance, and continuous learning."
  },
  "media-planner": {
    title: "Media Planner",
    department: "Media",
    location: "Cairo, Egypt",
    type: "Full-time",
    about: "Plan and execute media strategies that maximize reach, frequency, and impact. You'll analyze data, negotiate placements, and optimize campaigns across OOH, TV, radio, and digital channels.",
    responsibilities: [
      "Develop comprehensive media plans aligned with campaign objectives",
      "Analyze audience data and media consumption patterns",
      "Negotiate rates and placements with media vendors",
      "Manage media budgets and optimize spend allocation",
      "Monitor campaign performance and provide insights",
      "Collaborate with creative teams on placement strategies",
      "Present media recommendations to clients",
      "Stay updated on media landscape and emerging channels"
    ],
    requirements: [
      "4+ years of media planning experience",
      "Deep knowledge of Egyptian and regional media landscape",
      "Proficiency in media planning tools and analytics platforms",
      "Strong negotiation and vendor management skills",
      "Excellent numerical and analytical abilities",
      "Experience managing budgets of $500K+",
      "Bachelor's degree in Marketing, Advertising, or related field",
      "Fluency in English and Arabic"
    ],
    niceToHave: [
      "Experience with programmatic media buying",
      "Knowledge of attribution modeling and measurement",
      "Certifications from Google, Facebook, or media platforms",
      "Understanding of outdoor and OOH measurement"
    ],
    team: "Our Media team combines strategic thinking with execution excellence, working across traditional and digital channels to deliver measurable results for clients throughout the region."
  },
  "experiential-producer": {
    title: "Experiential Producer",
    department: "Experiential",
    location: "Multiple Locations",
    type: "Full-time",
    about: "Bring brand experiences to life through flawless production and execution. You'll manage events, roadshows, exhibitions, and activations from concept to completion.",
    responsibilities: [
      "Produce end-to-end experiential activations and events",
      "Manage budgets, timelines, and production schedules",
      "Coordinate with vendors, venues, and production teams",
      "Oversee on-site execution and troubleshoot issues",
      "Ensure brand guidelines and safety standards are met",
      "Manage logistics for multi-city roadshow campaigns",
      "Lead post-event reporting and performance analysis",
      "Build and maintain relationships with production partners"
    ],
    requirements: [
      "5+ years in event or experiential production",
      "Proven track record managing large-scale activations",
      "Strong project management and organizational skills",
      "Experience with budget management ($100K+ events)",
      "Excellent problem-solving and crisis management abilities",
      "Willingness to travel extensively across the region",
      "Bachelor's degree in Event Management or related field",
      "Fluency in English (Arabic is a plus)"
    ],
    niceToHave: [
      "Experience with branded bus roadshows",
      "Knowledge of LED and digital integration in events",
      "Certifications in event management or production",
      "Experience managing international productions"
    ],
    team: "Our Experiential team is passionate about creating memorable brand moments. You'll work with designers, strategists, and technical crews to deliver experiences that engage and inspire."
  },
  "account-director": {
    title: "Account Director",
    department: "Client Services",
    location: "Dubai, UAE",
    type: "Full-time",
    about: "Lead client relationships and drive business growth. You'll be the strategic partner and trusted advisor for key accounts, ensuring exceptional service delivery and long-term partnership success.",
    responsibilities: [
      "Manage and grow strategic client relationships",
      "Lead account teams and coordinate cross-functional collaboration",
      "Develop strategic recommendations and business proposals",
      "Oversee project timelines, budgets, and deliverables",
      "Identify and pursue new business opportunities within accounts",
      "Present work and strategic plans to senior client stakeholders",
      "Monitor client satisfaction and proactively address concerns",
      "Contribute to agency new business pitches"
    ],
    requirements: [
      "8+ years in account management with 3+ years at director level",
      "Experience managing accounts worth $1M+ annually",
      "Strong business acumen and strategic thinking abilities",
      "Excellent client relationship and stakeholder management skills",
      "Proven track record of growing client accounts",
      "Experience leading and mentoring account teams",
      "Bachelor's degree in Business, Marketing, or related field",
      "Fluency in English (Arabic is a plus)"
    ],
    niceToHave: [
      "MBA or advanced business degree",
      "Experience in Middle East market",
      "Background in integrated agency environment",
      "Strong network of senior marketing contacts"
    ],
    team: "Join our Client Services team where we pride ourselves on being strategic partners, not just service providers. We work closely with all departments to deliver outstanding results for our clients."
  }
};

const JobDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const job = slug ? jobsData[slug] : null;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    portfolio: "",
    linkedin: "",
    coverLetter: "",
    consent: false
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!job) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container max-w-4xl py-24 px-6 text-center">
          <h1 className="text-4xl font-light mb-4">Job Not Found</h1>
          <p className="text-muted-foreground mb-8">The position you're looking for doesn't exist.</p>
          <Link to="/careers">
            <Button>View All Open Roles</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or DOC/DOCX file",
          variant: "destructive"
        });
        return;
      }
      
      // Validate file size (10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 10MB",
          variant: "destructive"
        });
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast({
        title: "Consent required",
        description: "Please consent to data processing to submit your application",
        variant: "destructive"
      });
      return;
    }

    if (!selectedFile) {
      toast({
        title: "Resume required",
        description: "Please upload your resume to submit your application",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call to HubSpot or backend
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Application submitted!",
        description: "Thanks — we've received your application. Our team will be in touch.",
      });
      
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        location: "",
        portfolio: "",
        linkedin: "",
        coverLetter: "",
        consent: false
      });
      setSelectedFile(null);
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-secondary/30 py-4 px-6">
        <div className="container max-w-6xl">
          <nav className="text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            {" → "}
            <Link to="/careers" className="hover:text-foreground transition-colors">Life at BrandMynd</Link>
            {" → "}
            <span className="text-foreground">{job.title}</span>
          </nav>
        </div>
      </div>

      {/* Job Hero */}
      <section className="py-16 px-6 bg-background">
        <div className="container max-w-6xl">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-light mb-6">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                {job.department}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                {job.location}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {job.type}
              </span>
            </div>
            <Button size="lg" onClick={scrollToForm}>
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      {/* Job Details */}
      <section className="py-16 px-6 bg-secondary/30">
        <div className="container max-w-4xl space-y-12">
          {/* About */}
          <div className="animate-fade-in">
            <h2 className="text-2xl font-medium mb-4">About the Role</h2>
            <p className="text-muted-foreground leading-relaxed">{job.about}</p>
          </div>

          {/* Responsibilities */}
          <div className="animate-fade-in">
            <h2 className="text-2xl font-medium mb-4">Responsibilities</h2>
            <ul className="space-y-3">
              {job.responsibilities.map((item: string, index: number) => (
                <li key={index} className="flex gap-3 text-muted-foreground">
                  <span className="text-primary mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="animate-fade-in">
            <h2 className="text-2xl font-medium mb-4">Requirements</h2>
            <ul className="space-y-3">
              {job.requirements.map((item: string, index: number) => (
                <li key={index} className="flex gap-3 text-muted-foreground">
                  <span className="text-primary mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nice to Have */}
          {job.niceToHave && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-medium mb-4">Nice to Have</h2>
              <ul className="space-y-3">
                {job.niceToHave.map((item: string, index: number) => (
                  <li key={index} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* The Team */}
          {job.team && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-medium mb-4">The Team</h2>
              <p className="text-muted-foreground leading-relaxed">{job.team}</p>
            </div>
          )}
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="py-24 px-6 bg-background">
        <div className="container max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-light">
                Apply for <span className="font-medium">{job.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+971 50 123 4567"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location (City, Country) *</Label>
                    <Input
                      id="location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="Dubai, UAE"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="portfolio">Portfolio/Website</Label>
                    <Input
                      id="portfolio"
                      name="portfolio"
                      type="url"
                      value={formData.portfolio}
                      onChange={handleChange}
                      placeholder="https://yourportfolio.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn Profile</Label>
                    <Input
                      id="linkedin"
                      name="linkedin"
                      type="url"
                      value={formData.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coverLetter">Cover Letter / Note *</Label>
                  <Textarea
                    id="coverLetter"
                    name="coverLetter"
                    value={formData.coverLetter}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us why you're a great fit for this role..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resume">Upload Resume * (PDF or DOC/DOCX, max 10MB)</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="cursor-pointer"
                    />
                    {selectedFile && (
                      <span className="text-sm text-muted-foreground flex items-center gap-2">
                        <Upload className="w-4 h-4" />
                        {selectedFile.name}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="consent"
                    checked={formData.consent}
                    onCheckedChange={(checked) => 
                      setFormData(prev => ({ ...prev, consent: checked as boolean }))
                    }
                  />
                  <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                    I consent to the processing of my data for recruitment purposes in accordance with BrandMynd's privacy policy. *
                  </Label>
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Didn't find your role?</p>
            <Link to="/careers">
              <Button variant="outline">Send us your portfolio</Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JobDetail;
