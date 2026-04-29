import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import WhatWeDo from "./pages/WhatWeDo";
import WhoWeAre from "./pages/WhoWeAre";
import BrandCreation from "./pages/BrandCreation";
import BrandProjects from "./pages/BrandProjects";
import Campaigns from "./pages/Campaigns";
import Media from "./pages/Media";
import Experiential from "./pages/Experiential";
import Digital from "./pages/Digital";
import ExhibitionsDisplays from "./pages/ExhibitionsDisplays";
import CorporateEvents from "./pages/CorporateEvents";
import ScreensDisplays from "./pages/ScreensDisplays";
import FilmProduction from "./pages/FilmProduction";
import Careers from "./pages/Careers";
import JobDetail from "./pages/JobDetail";
import Contact from "./pages/Contact";
import ViaProject from "./pages/ViaProject";
import SafriyatProject from "./pages/SafriyatProject";
import SahertuProject from "./pages/SahertuProject";
import GymRogueProject from "./pages/GymRogueProject";
import OverDopeProject from "./pages/OverDopeProject";
import AristonProject from "./pages/AristonProject";
import BodyMastersProject from "./pages/BodyMastersProject";
import MideaMomentsProject from "./pages/MideaMomentsProject";
import BookCapabilitiesCall from "./pages/BookCapabilitiesCall";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/brand-creation" element={<BrandCreation />} />
            <Route path="/brand-projects" element={<BrandProjects />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/media" element={<Media />} />
            <Route path="/experiential" element={<Experiential />} />
            <Route path="/what-we-do/corporate-events" element={<CorporateEvents />} />
            <Route path="/what-we-do/film-production" element={<FilmProduction />} />
            <Route path="/what-we-do/screens-and-displays" element={<ScreensDisplays />} />
            <Route path="/digital" element={<Digital />} />
            <Route path="/exhibitions-and-displays" element={<ExhibitionsDisplays />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:slug" element={<JobDetail />} />
            <Route path="/book-capabilities-call" element={<BookCapabilitiesCall />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/via" element={<ViaProject />} />
            <Route path="/projects/safriyat" element={<SafriyatProject />} />
            <Route path="/projects/gymrogue" element={<GymRogueProject />} />
            <Route path="/projects/overdope" element={<OverDopeProject />} />
            <Route path="/projects/sahertu" element={<SahertuProject />} />
            <Route path="/projects/ariston-30-years" element={<AristonProject />} />
            <Route path="/projects/bodymasters-led" element={<BodyMastersProject />} />
            <Route path="/what-we-do/experiential/midea-moments-roadshow" element={<MideaMomentsProject />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
