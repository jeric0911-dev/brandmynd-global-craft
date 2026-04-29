import { useState } from "react";
import { Menu, X } from "lucide-react";
import brandLogoWhite from "@/assets/brandmynd-logo-white.png";
import brandLogoSmallWhite from "@/assets/brandmynd-logo-small-white.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="container px-2 xxs:px-3 xs:px-4 sm:px-6 py-2 xxs:py-3 xs:py-4 sm:py-6 flex items-center justify-between">
        <a href="/" className="flex items-center absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
          <img 
            src={brandLogoWhite} 
            alt="BrandMynd" 
            className="h-12 xxs:h-14 xs:h-16 sm:h-16 md:h-20"
          />
        </a>
        
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white hover:text-white/80 transition-colors ml-auto"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} className="xxs:w-6 xxs:h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8" /> : <Menu size={22} className="xxs:w-6 xxs:h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8" />}
        </button>
      </div>

      {/* Burger menu - Elegant slide-in panel */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsMenuOpen(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <nav 
            className="absolute right-0 top-0 h-full w-64 bg-black/95 backdrop-blur-md px-8 pt-8 flex flex-col shadow-2xl animate-slide-in-right"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with logo and close button */}
            <div className="flex items-start justify-between mb-12">
              <img 
                src={brandLogoSmallWhite} 
                alt="BrandMynd" 
                className="h-16"
              />
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-white/70 transition-colors -mt-2"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            {/* Navigation links */}
            <div className="flex flex-col gap-2">
              <a 
                href="/who-we-are" 
                className="text-base font-bold text-white hover:text-white/70 transition-colors py-2 border-b border-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Who We Are
              </a>
              
              <a 
                href="/what-we-do" 
                className="text-base font-bold text-white hover:text-white/70 transition-colors py-2 border-b border-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                What We Do
              </a>
              
              <a 
                href="/careers" 
                className="text-base font-bold text-white hover:text-white/70 transition-colors py-2 border-b border-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Work At BrandMynd
              </a>
              <a 
                href="/book-capabilities-call" 
                className="text-base font-bold text-white hover:text-white/70 transition-colors py-2 border-b border-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Book a Capabilities Call
              </a>
              <a 
                href="/contact" 
                className="text-base font-bold text-white hover:text-white/70 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Get In Touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
