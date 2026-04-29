import client1 from "@/assets/client-1.png";
import client2 from "@/assets/client-2.png";
import client3 from "@/assets/client-3.png";
import client4 from "@/assets/client-4.png";
import client5 from "@/assets/client-5.png";
import client6 from "@/assets/client-6.png";
import client7 from "@/assets/client-7.png";
import client8 from "@/assets/client-8.png";
import clientUps from "@/assets/client-ups.png";
import clientAirfrance from "@/assets/client-airfrance.png";
import clientBupa from "@/assets/client-bupa.png";
import clientCitibank from "@/assets/client-citibank.png";
import clientGoodyear from "@/assets/client-goodyear.png";
import clientHuawei from "@/assets/client-huawei.png";
import clientMastercard from "@/assets/client-mastercard.png";
import clientStc from "@/assets/client-stc.png";

const ClientProof = () => {
  const clients = [
    { name: "Kempinski", logo: client1 },
    { name: "Mercedes-Benz", logo: client2 },
    { name: "Dior", logo: client3 },
    { name: "Ford", logo: client4 },
    { name: "Omega", logo: client5 },
    { name: "Pandora", logo: client6 },
    { name: "Ariston", logo: client7 },
    { name: "The Body Shop", logo: client8 },
    { name: "UPS", logo: clientUps },
    { name: "Air France", logo: clientAirfrance },
    { name: "Bupa", logo: clientBupa },
    { name: "Citibank", logo: clientCitibank },
    { name: "Goodyear", logo: clientGoodyear },
    { name: "Huawei", logo: clientHuawei },
    { name: "Mastercard", logo: clientMastercard },
    { name: "STC", logo: clientStc }
  ];

  const LogoSet = () => (
    <>
      {clients.map((client, index) => (
        <div 
          key={index}
          className="flex items-center justify-center h-32 sm:h-24 md:h-28 shrink-0 opacity-70 hover:opacity-100 transition-all duration-300 mx-4 sm:mx-7 md:mx-10"
        >
          <img 
            src={client.logo} 
            alt={client.name} 
            className="h-20 sm:h-18 md:h-20 w-auto object-contain"
          />
        </div>
      ))}
    </>
  );

  return (
    <section className="py-6 sm:py-8 md:py-12 border-y border-border bg-white overflow-hidden">
      <div className="relative">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        {/* Seamless infinite scrolling container */}
        <div className="flex w-max animate-marquee">
          <LogoSet />
          <LogoSet />
        </div>
      </div>
    </section>
  );
};

export default ClientProof;
