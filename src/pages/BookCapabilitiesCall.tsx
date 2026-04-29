import { useState, useEffect } from "react";
import { format, addDays, isWeekend, startOfDay } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { invokeEdgeFunction } from "@/lib/invokeEdgeFunction";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, Clock, CheckCircle, ArrowLeft, Loader2 } from "lucide-react";
import bookCapabilitiesHero from "@/assets/book-capabilities-hero.png";

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

const BookCapabilitiesCall = () => {
  const { toast } = useToast();
  const [step, setStep] = useState<"date" | "time" | "details" | "confirmed">("date");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
  // Track when form was loaded for timing-based bot detection
  const [formLoadTime] = useState(() => Date.now());

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setBookedTimes([]);
    if (date) {
      setStep("time");
    }
  };

  // Fetch booked slots for the selected date when on the time step
  useEffect(() => {
    if (step !== "time" || !selectedDate) return;
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    setAvailabilityLoading(true);
    invokeEdgeFunction<{ date?: string; bookedTimes?: string[] }>("get-booking-availability", { date: dateStr })
      .then(({ data, error }) => {
        if (error) {
          // If function not deployed (404), treat all slots as available
          if (error.message?.includes("not deployed") || error.message?.includes("404")) {
            setBookedTimes([]);
            return;
          }
          toast({
            title: "Could not load availability",
            description: "All times shown may not be available. Please try again or pick another date.",
            variant: "destructive",
          });
          setBookedTimes([]);
          return;
        }
        setBookedTimes(data?.bookedTimes ?? []);
      })
      .finally(() => setAvailabilityLoading(false));
  }, [step, selectedDate, toast]);

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("details");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select a date and time for your call.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.name?.trim() || !formData.email?.trim() || !formData.company?.trim() || !formData.country?.trim() || !formData.city?.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (name, email, company, country, city).",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await invokeEdgeFunction("send-booking-confirmation", {
        name: formData.name,
        email: formData.email,
        company: formData.company,
        country: formData.country,
        city: formData.city,
        phone: formData.phone,
        selectedDate: format(selectedDate, "yyyy-MM-dd"),
        selectedTime: selectedTime,
        message: formData.message,
        website: formData.website,
        submittedAt: formLoadTime,
      });

      if (error) throw error;
      if (data && typeof data === "object" && "error" in data && (data as { error?: string }).error) {
        const details = (data as { details?: string }).details;
        throw new Error(details || (data as { error: string }).error);
      }

      setStep("confirmed");
      toast({
        title: "Booking Confirmed!",
        description: "You will receive a confirmation email shortly.",
      });
    } catch (error: any) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const goBack = () => {
    if (step === "time") setStep("date");
    else if (step === "details") setStep("time");
  };

  // Disable weekends and past dates
  const disabledDays = (date: Date) => {
    const today = startOfDay(new Date());
    return date < today || isWeekend(date);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-[50vh] min-h-[400px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bookCapabilitiesHero})` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <Header />
        <div className="relative z-10 container h-full flex items-center justify-center text-center px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Book a Capabilities Call
            </h1>
            <p className="text-lg md:text-xl text-white/90">
              Schedule a conversation with our team to discover how we can elevate your brand
            </p>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24">
        <div className="container px-6">
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className={`flex items-center gap-2 ${step === "date" || step === "time" || step === "details" || step === "confirmed" ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "date" || step === "time" || step === "details" || step === "confirmed" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  1
                </div>
                <span className="hidden sm:inline font-medium">Select Date</span>
              </div>
              <div className="w-8 h-px bg-border" />
              <div className={`flex items-center gap-2 ${step === "time" || step === "details" || step === "confirmed" ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "time" || step === "details" || step === "confirmed" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  2
                </div>
                <span className="hidden sm:inline font-medium">Choose Time</span>
              </div>
              <div className="w-8 h-px bg-border" />
              <div className={`flex items-center gap-2 ${step === "details" || step === "confirmed" ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "details" || step === "confirmed" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  3
                </div>
                <span className="hidden sm:inline font-medium">Your Details</span>
              </div>
              <div className="w-8 h-px bg-border" />
              <div className={`flex items-center gap-2 ${step === "confirmed" ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === "confirmed" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  4
                </div>
                <span className="hidden sm:inline font-medium">Confirmed</span>
              </div>
            </div>

            {/* Step Content */}
            <div className="bg-card rounded-2xl shadow-lg p-8 md:p-12">
              {step === "date" && (
                <div className="text-center">
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <CalendarIcon className="w-8 h-8 text-primary" />
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">Select a Date</h2>
                  </div>
                  <p className="text-muted-foreground mb-8">Choose a convenient date for your capabilities call</p>
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={handleDateSelect}
                      disabled={disabledDays}
                      className="rounded-md border pointer-events-auto"
                      fromDate={new Date()}
                      toDate={addDays(new Date(), 60)}
                    />
                  </div>
                </div>
              )}

              {step === "time" && (
                <div>
                  <button 
                    onClick={goBack}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to date selection
                  </button>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                      <Clock className="w-8 h-8 text-primary" />
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground">Choose a Time</h2>
                    </div>
                    <p className="text-muted-foreground mb-2">
                      {selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")}
                    </p>
                    <p className="text-sm text-muted-foreground mb-8">All times are in GST (Gulf Standard Time)</p>
                    {availabilityLoading ? (
                      <div className="flex items-center justify-center gap-2 py-8 text-muted-foreground">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>Checking availability...</span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                        {timeSlots.map((time) => {
                          const isBooked = bookedTimes.includes(time);
                          return (
                            <Button
                              key={time}
                              variant={selectedTime === time ? "default" : "outline"}
                              className="h-14 text-lg"
                              onClick={() => !isBooked && handleTimeSelect(time)}
                              disabled={isBooked}
                            >
                              {time}
                              {isBooked && (
                                <span className="ml-1 text-xs opacity-80">(Booked)</span>
                              )}
                            </Button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {step === "details" && (
                <div>
                  <button 
                    onClick={goBack}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to time selection
                  </button>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Your Details</h2>
                    <div className="inline-flex items-center gap-4 bg-muted/50 rounded-lg px-6 py-3">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                        <span className="font-medium">{selectedDate && format(selectedDate, "MMM d, yyyy")}</span>
                      </div>
                      <div className="w-px h-5 bg-border" />
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="font-medium">{selectedTime}</span>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="John Smith"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="john@company.com"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name *</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Your Company"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+971 50 123 4567"
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="country">Country *</Label>
                        <Input
                          id="country"
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          placeholder="e.g. United Arab Emirates"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Dubai"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">What would you like to discuss?</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project or what you'd like to learn about our capabilities..."
                        rows={4}
                      />
                    </div>
                    
                    {/* Honeypot field - hidden from real users, bots will fill it */}
                    <div className="absolute -left-[9999px] opacity-0 h-0 overflow-hidden" aria-hidden="true">
                      <Input
                        type="text"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>
                    
                    <Button
                      type="submit" 
                      className="w-full h-14 text-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Confirming Booking..." : "Confirm Booking"}
                    </Button>
                  </form>
                </div>
              )}

              {step === "confirmed" && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    Thank you for scheduling a capabilities call with us. We've sent a confirmation email to <strong>{formData.email}</strong>.
                  </p>
                  <div className="bg-muted/50 rounded-lg px-6 py-4 inline-block mb-8">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                        <span className="font-medium">{selectedDate && format(selectedDate, "EEEE, MMMM d, yyyy")}</span>
                      </div>
                      <div className="w-px h-5 bg-border" />
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="font-medium">{selectedTime} GST</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Our team will reach out to you shortly with the meeting details.
                    </p>
                    <Button variant="outline" onClick={() => window.location.href = "/"}>
                      Return to Homepage
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookCapabilitiesCall;
