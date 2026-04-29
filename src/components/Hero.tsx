import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroVideo from "@/assets/hero-video.mp4";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-2 xxs:px-3 xs:px-4 sm:px-6 py-8 xxs:py-10 xs:py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0">
        <video 
          src={heroVideo} 
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      
      <div className="container max-w-5xl relative z-10 text-center animate-fade-in px-1">
        <h1 className="text-xl xxs:text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light mb-2 xxs:mb-3 xs:mb-4 sm:mb-6 leading-tight text-white">
          BrandMynd partners with brands to{" "}
          <span className="font-medium">compete globally.</span>
        </h1>
        
        <p className="text-xs xxs:text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-white/80 mb-4 xxs:mb-5 xs:mb-6 sm:mb-8 md:mb-12 max-w-2xl mx-auto font-light px-1">
          Strategy first. Integrated execution. Real impact.
        </p>
        
        <Link 
          to="/what-we-do"
          className="inline-flex items-center gap-1.5 xxs:gap-2 text-white text-xs xxs:text-sm xs:text-base sm:text-lg font-light hover:text-white/80 transition-colors group"
        >
          <ArrowRight className="w-3.5 h-3.5 xxs:w-4 xxs:h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
          See what we do
        </Link>
      </div>
    </section>
  );
};

export default Hero;
