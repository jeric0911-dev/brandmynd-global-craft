import { Linkedin, Instagram } from "lucide-react";
import brandLogo from "@/assets/brandmynd-logo.png";

const Footer = () => {
  const offices = [
    "Riyadh", "Jeddah", "Dubai", "Bahrain", "Cairo",
    "London", "Beirut", "Istanbul", "Doha", "Kerala"
  ];

  return (
    <footer className="py-6 xxs:py-8 xs:py-10 sm:py-12 md:py-14 lg:py-16 px-2 xxs:px-3 xs:px-4 sm:px-6 border-t border-border">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 xxs:gap-6 xs:gap-7 sm:gap-8 md:gap-10 lg:gap-12 mb-4 xxs:mb-5 xs:mb-6 sm:mb-8 md:mb-10 lg:mb-12">
          <div className="text-center sm:text-left">
            <img 
              src={brandLogo} 
              alt="BrandMynd" 
              className="h-10 xxs:h-12 xs:h-14 sm:h-10 md:h-12 mb-2 xxs:mb-2.5 xs:mb-3 sm:mb-4 md:mb-5 lg:mb-6 mx-auto sm:mx-0"
            />
            <p className="text-muted-foreground mb-2 xxs:mb-2.5 xs:mb-3 sm:mb-4 text-[10px] xxs:text-xs xs:text-sm sm:text-base">
              Global brand strategy and integrated marketing.
            </p>
            <div className="flex gap-2 xxs:gap-2.5 xs:gap-3 sm:gap-4 justify-center sm:justify-start">
              <a href="https://www.linkedin.com/company/brandmynd" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="w-3.5 h-3.5 xxs:w-4 xxs:h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="w-3.5 h-3.5 xxs:w-4 xxs:h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <h4 className="font-medium mb-1.5 xxs:mb-2 xs:mb-2.5 sm:mb-3 md:mb-4 text-xs xxs:text-sm xs:text-base">Global Offices</h4>
            <div className="grid grid-cols-2 gap-0.5 xxs:gap-1 xs:gap-1.5 sm:gap-2">
              {offices.map((office, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors text-[10px] xxs:text-xs xs:text-sm"
                >
                  {office}
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <h4 className="font-medium mb-1.5 xxs:mb-2 xs:mb-2.5 sm:mb-3 md:mb-4 text-xs xxs:text-sm xs:text-base">Contact</h4>
            <p className="text-muted-foreground mb-2">
              <a href="mailto:hello@brandmynd.com" className="hover:text-foreground transition-colors text-[10px] xxs:text-xs xs:text-sm sm:text-base">
                hello@brandmynd.com
              </a>
            </p>
          </div>
        </div>
        
        <div className="pt-3 xxs:pt-4 xs:pt-5 sm:pt-6 md:pt-8 border-t border-border text-center text-[9px] xxs:text-[10px] xs:text-xs sm:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BrandMynd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
