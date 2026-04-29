import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { Linkedin, Instagram } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { contactSchema } from "@/lib/validation";
import { invokeEdgeFunction } from "@/lib/invokeEdgeFunction";
import contactHero from "@/assets/contact-hero.jpg";
import globalOfficesImage from "@/assets/global-locations-skyline.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    country: "",
    city: "",
    phone: "",
    message: "",
    // Honeypot field - hidden from users, bots will fill it
    website: ""
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Track when form was loaded for timing-based bot detection
  const [formLoadTime] = useState(() => Date.now());
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse({ ...formData, file });
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const path = err.path[0];
        if (path !== undefined && typeof path === "string") {
          fieldErrors[path] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    if (file) {
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip'];
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (!allowedTypes.includes(file.type)) {
        setErrors((prev) => ({ ...prev, file: "Please upload a PDF, DOCX, or ZIP file." }));
        return;
      }
      if (file.size > maxSize) {
        setErrors((prev) => ({ ...prev, file: "File size must be less than 10MB." }));
        return;
      }
    }

    const validatedData = result.data;
    setIsSubmitting(true);

    try {
      // Send to edge function (uses proxy in dev to avoid CORS)
      const { data: resData, error } = await invokeEdgeFunction("send-contact-email", {
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        country: validatedData.country,
        city: validatedData.city,
        phone: validatedData.phone || undefined,
        message: validatedData.message,
        fileName: file?.name || undefined,
        website: formData.website,
        submittedAt: formLoadTime,
      });

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }
      if (resData && typeof resData === "object" && "error" in resData && (resData as { error?: string }).error) {
        const details = (resData as { details?: string }).details;
        throw new Error(details || (resData as { error: string }).error);
      }
      
      toast({
        title: "Thank you!",
        description: "We've received your message. Our team will be in touch shortly.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        country: "",
        city: "",
        phone: "",
        message: "",
        website: ""
      });
      setFile(null);
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          const path = err.path[0];
          if (path !== undefined && typeof path === "string") {
            fieldErrors[path] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        toast({
          title: "Error",
          description: error instanceof Error ? error.message : "Something went wrong. Please try again or email us directly at hello@brandmynd.com",
          variant: "destructive"
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (errors.file) setErrors((prev) => ({ ...prev, file: "" }));
    }
  };

  const offices = [
    "Riyadh", "Jeddah", "Dubai", "Bahrain", "Cairo",
    "London", "Beirut", "Istanbul", "Doha", "Kerala"
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Contact Us"
        description="Let's build something remarkable together. Get in touch with BrandMynd for projects, partnerships, or collaborations."
        canonical="/contact"
        keywords="contact BrandMynd, brand agency contact, marketing agency contact, get in touch"
      />
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={contactHero} 
            alt="" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        
        <div className="container max-w-4xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-6 leading-tight text-white">
            Let's build something{" "}
            <span className="font-medium">remarkable together.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
            We'd love to hear from you — whether it's a project, partnership, or collaboration, let's start the conversation.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 px-6 bg-background">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Send us a message.
            </h2>
            <p className="text-muted-foreground text-lg">
              Share your details and a short brief — our team will get back to you within 24 hours.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <Input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.name ? "border-red-500" : ""}`}
                />
                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>
              <div className="space-y-1">
                <Input
                  type="email"
                  name="email"
                  placeholder="Work Email *"
                  value={formData.email}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <Input
                  type="text"
                  name="company"
                  placeholder="Company Name *"
                  value={formData.company}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.company ? "border-red-500" : ""}`}
                />
                {errors.company && <p className="text-sm text-red-600">{errors.company}</p>}
              </div>
              <div className="space-y-1">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.phone ? "border-red-500" : ""}`}
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <Input
                  type="text"
                  name="country"
                  placeholder="Country *"
                  value={formData.country}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.country ? "border-red-500" : ""}`}
                />
                {errors.country && <p className="text-sm text-red-600">{errors.country}</p>}
              </div>
              <div className="space-y-1">
                <Input
                  type="text"
                  name="city"
                  placeholder="City *"
                  value={formData.city}
                  onChange={handleChange}
                  className={`bg-background border-input ${errors.city ? "border-red-500" : ""}`}
                />
                {errors.city && <p className="text-sm text-red-600">{errors.city}</p>}
              </div>
            </div>
            
            <div className="space-y-1">
              <Textarea
                name="message"
                placeholder="Message / Project Brief *"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className={`bg-background border-input resize-none ${errors.message ? "border-red-500" : ""}`}
              />
              {errors.message && <p className="text-sm text-red-600">{errors.message}</p>}
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium mb-2 text-foreground">
                Attach a project brief or RFP (optional)
              </label>
              <Input
                type="file"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.zip"
                className={`bg-background border-input cursor-pointer ${errors.file ? "border-red-500" : ""}`}
              />
              <p className="text-xs text-muted-foreground mt-2">
                PDF, DOCX, or ZIP — max 10MB
              </p>
              {errors.file && <p className="text-sm text-red-600">{errors.file}</p>}
            </div>

            {/* Honeypot field - hidden from real users, bots will fill it */}
            <div className="absolute -left-[9999px] opacity-0 h-0 overflow-hidden" aria-hidden="true">
              <Input
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            
            <Button 
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full md:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-medium"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </section>

      {/* Direct Contact Info Section */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-12">
            Contact us directly.
          </h2>
          
          <div className="space-y-6 mb-12">
            <div>
              <p className="text-lg mb-2">
                <span className="font-medium">General Inquiries</span>
              </p>
              <a 
                href="mailto:hello@brandmynd.com" 
                className="text-primary hover:underline text-lg"
              >
                hello@brandmynd.com
              </a>
            </div>
            
          </div>
          
          <div className="flex justify-center gap-6">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={32} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={32} />
            </a>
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

      {/* CTA Banner */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Ready to start?
          </h2>
          <p className="text-xl mb-10 text-primary-foreground/90">
            Let's talk about your next big idea.
          </p>
          
          <Button 
            size="lg"
            variant="secondary"
            className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 py-6 text-lg font-medium transition-all"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Book a capabilities call
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
