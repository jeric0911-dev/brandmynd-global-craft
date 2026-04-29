import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { contactSchema } from "@/lib/validation";
import { invokeEdgeFunction } from "@/lib/invokeEdgeFunction";

const ContactForm = () => {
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Track when form was loaded for timing-based bot detection
  const [formLoadTime] = useState(() => Date.now());
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const result = contactSchema.safeParse(formData);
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
    const validatedData = result.data;
    setIsSubmitting(true);

    try {
      // Send to edge function (uses proxy in dev to avoid CORS)
      const { data, error } = await invokeEdgeFunction("send-contact-email", {
        name: validatedData.name,
        email: validatedData.email,
        company: validatedData.company,
        country: validatedData.country,
        city: validatedData.city,
        phone: validatedData.phone || undefined,
        message: validatedData.message,
        website: formData.website,
        submittedAt: formLoadTime,
      });

      if (error) {
        console.error("Edge function error:", error);
        throw error;
      }
      if (data && typeof data === "object" && "error" in data && (data as { error?: string }).error) {
        const details = (data as { details?: string }).details;
        throw new Error(details || (data as { error: string }).error);
      }
      
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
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
        const message = error instanceof Error ? error.message : "Something went wrong. Please try again or email us directly at hello@brandmynd.com";
        toast({
          title: "Error",
          description: message,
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

  return (
    <section id="contact" className="py-6 xxs:py-8 xs:py-10 sm:py-14 md:py-20 lg:py-24 px-2 xxs:px-3 xs:px-4 sm:px-6 bg-secondary/30">
      <div className="container max-w-2xl">
        <h2 className="text-lg xxs:text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-1.5 xxs:mb-2 xs:mb-3 sm:mb-4 text-center">
          Start a conversation
        </h2>
        <p className="text-muted-foreground text-center mb-4 xxs:mb-5 xs:mb-6 sm:mb-8 md:mb-10 lg:mb-12 text-xs xxs:text-sm xs:text-base sm:text-lg">
          Tell us about your brand challenge
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-2 xxs:space-y-2.5 xs:space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 xxs:gap-2.5 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            <div className="space-y-1">
              <Input
                type="text"
                name="name"
                placeholder="Name *"
                value={formData.name}
                onChange={handleChange}
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.name ? "border-red-500" : ""}`}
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
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.email ? "border-red-500" : ""}`}
              />
              {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 xxs:gap-2.5 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            <div className="space-y-1">
              <Input
                type="text"
                name="company"
                placeholder="Company *"
                value={formData.company}
                onChange={handleChange}
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.company ? "border-red-500" : ""}`}
              />
              {errors.company && <p className="text-sm text-red-600">{errors.company}</p>}
            </div>
            <div className="space-y-1">
              <Input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.phone ? "border-red-500" : ""}`}
              />
              {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 xxs:gap-2.5 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            <div className="space-y-1">
              <Input
                type="text"
                name="country"
                placeholder="Country *"
                value={formData.country}
                onChange={handleChange}
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.country ? "border-red-500" : ""}`}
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
                className={`bg-background text-xs xxs:text-sm xs:text-base ${errors.city ? "border-red-500" : ""}`}
              />
              {errors.city && <p className="text-sm text-red-600">{errors.city}</p>}
            </div>
          </div>
          
          <div className="space-y-1">
            <Textarea
              name="message"
              placeholder="Tell us about your project *"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className={`bg-background resize-none text-xs xxs:text-sm xs:text-base ${errors.message ? "border-red-500" : ""}`}
            />
            {errors.message && <p className="text-sm text-red-600">{errors.message}</p>}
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
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-5 xxs:px-6 xs:px-8 sm:px-10 md:px-12 py-2.5 xxs:py-3 xs:py-4 sm:py-5 md:py-6 text-xs xxs:text-sm xs:text-base sm:text-lg font-medium"
          >
            {isSubmitting ? "Sending..." : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
