import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CTABanner = () => {
  return (
    <section className="py-6 xxs:py-8 xs:py-10 sm:py-14 md:py-20 lg:py-24 px-2 xxs:px-3 xs:px-4 sm:px-6 bg-primary text-primary-foreground">
      <div className="container max-w-4xl text-center">
        <h2 className="text-lg xxs:text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-3 xxs:mb-4 xs:mb-5 sm:mb-6 md:mb-8 lg:mb-10 leading-tight px-1">
          Let's talk about your next market-shaping project.
        </h2>
        
        <Button 
          size="lg"
          variant="secondary"
          className="bg-accent text-accent-foreground hover:bg-accent/90 px-3 xxs:px-4 xs:px-5 sm:px-6 md:px-8 lg:px-10 py-2 xxs:py-2.5 xs:py-3 sm:py-4 md:py-5 lg:py-6 text-xs xxs:text-sm xs:text-base sm:text-lg font-medium transition-all"
          asChild
        >
          <Link to="/contact">Book a capabilities call</Link>
        </Button>
      </div>
    </section>
  );
};

export default CTABanner;
