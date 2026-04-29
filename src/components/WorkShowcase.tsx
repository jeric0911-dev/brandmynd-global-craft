import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import viaImage from "@/assets/project-via.jpg";
import overDopeImage from "@/assets/project-overdope.jpg";
import bodyMastersImage from "@/assets/bodymasters-hero.jpg";
import mideaBusImage from "@/assets/midea-bus-roadshow.jpg";
import pandoraPackagingImage from "@/assets/pandora-packaging.jpg";
import lgBoothImage from "@/assets/lg-exhibition-booth.jpg";
import aristonEventImage from "@/assets/ariston-anniversary-event.jpg";
import bodyMastersWebsiteImage from "@/assets/bodymasters-website.jpg";

const WorkShowcase = () => {
  const projects = [
    {
      client: "VIA",
      project: "Global Home Appliances Brand",
      image: viaImage,
      link: "/projects/via"
    },
    {
      client: "OverDope",
      project: "Street Fashion Brand",
      image: overDopeImage,
      link: "/projects/overdope"
    },
    {
      client: "Body Masters",
      project: "Immersive LED Cube Installation",
      image: bodyMastersImage,
      link: "/projects/bodymasters"
    },
    {
      client: "Midea",
      project: "Bus Roadshow Campaign",
      image: mideaBusImage,
      link: "#"
    },
    {
      client: "Pandora",
      project: "Packaging Production",
      image: pandoraPackagingImage,
      link: "#"
    },
    {
      client: "LG",
      project: "Exhibition Booth Design",
      image: lgBoothImage,
      link: "#"
    },
    {
      client: "Ariston",
      project: "30th Anniversary Corporate Event",
      image: aristonEventImage,
      link: "/projects/ariston"
    },
    {
      client: "Body Masters",
      project: "Fitness Brand Website Design",
      image: bodyMastersWebsiteImage,
      link: "#"
    }
  ];

  return (
    <section className="py-6 xxs:py-8 xs:py-10 sm:py-14 md:py-20 lg:py-24 px-2 xxs:px-3 xs:px-4 sm:px-6">
      <div className="container max-w-6xl">
        <h2 className="text-lg xxs:text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light mb-4 xxs:mb-5 xs:mb-6 sm:mb-8 md:mb-12 text-center">
          Work that shapes markets
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xxs:gap-4 xs:gap-5 sm:gap-4 md:gap-6 mb-4 xxs:mb-5 xs:mb-6 sm:mb-8 md:mb-12">
          {projects.map((project, index) => (
            <Link
              key={index}
              to={project.link}
              className="relative aspect-[4/3] rounded-sm overflow-hidden group cursor-pointer hover-lift"
            >
              <img 
                src={project.image} 
                alt={`${project.client} - ${project.project}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-2 xxs:p-2.5 xs:p-3 sm:p-4 md:p-6 lg:p-8">
                <div className="text-left">
                  <p className="text-[8px] xxs:text-[9px] xs:text-[10px] sm:text-xs md:text-sm text-white/80 mb-0.5 font-medium">
                    {project.client}
                  </p>
                  <h3 className="text-[10px] xxs:text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl font-medium text-white leading-tight">
                    {project.project}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            variant="outline"
            size="lg"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-3 xxs:px-4 xs:px-5 sm:px-6 md:px-8 py-2 xxs:py-2.5 xs:py-3 sm:py-4 md:py-5 text-xs xxs:text-sm xs:text-base sm:text-lg font-medium transition-all"
            asChild
          >
            <Link to="/what-we-do">Explore what we do</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WorkShowcase;
