import Hero from "@/components/sections/Hero";
import FeaturedListings from "@/components/sections/FeaturedListings";
import StatsBar from "@/components/sections/StatsBar";
import WhyFred from "@/components/sections/WhyFred";
import NeighborhoodSpotlight from "@/components/sections/NeighborhoodSpotlight";
import Testimonials from "@/components/sections/Testimonials";
import WhatsAppCTA from "@/components/sections/WhatsAppCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedListings />
      <StatsBar />
      <WhyFred />
      <NeighborhoodSpotlight />
      <Testimonials />
      <WhatsAppCTA />
    </>
  );
}
