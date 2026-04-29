import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Globe } from "lucide-react";
const AboutTeaser = () => {
  return (
    <section className="py-6 xxs:py-8 xs:py-10 sm:py-14 md:py-20 lg:py-24 px-2 xxs:px-3 xs:px-4 sm:px-6">
      <div className="container max-w-4xl text-center">
        <div className="mb-3 xxs:mb-4 xs:mb-5 sm:mb-6 md:mb-8 flex justify-center">
          <Globe className="w-8 h-8 xxs:w-9 xxs:h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 text-muted-foreground" strokeWidth={1} />
        </div>
        
        <p className="text-sm xxs:text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl font-light mb-3 xxs:mb-4 xs:mb-5 sm:mb-6 md:mb-8 leading-relaxed px-1">
          An independent agency with creative hubs in 10 markets shaping brands across industries.
        </p>
        
        <Button 
          variant="outline" 
          size="lg" 
          className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-3 xxs:px-4 xs:px-5 sm:px-6 md:px-8 py-2 xxs:py-2.5 xs:py-3 sm:py-4 md:py-5 text-xs xxs:text-sm xs:text-base sm:text-lg font-medium transition-all"
          asChild
        >
          <Link to="/who-we-are">Meet BrandMynd</Link>
        </Button>
      </div>
    </section>
  );
};
export default AboutTeaser;