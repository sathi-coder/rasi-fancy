import Journey from "@/components/Journey";
import ImageStory from "@/components/ImageStory";
import FeaturedFavourites from "@/components/FeaturedFavourites";
import { BrandReveal, Contact, Footer } from "@/components/Editorial";
import Sections from "@/components/Sections";

/**
 * Flow:
 * 1. Journey            — 3D world opening
 * 2. ImageStory         — Cinematic jewellery scroll journey
 * 3. FeaturedFavourites — Premium editorial product showcase with 4 real photographic assets
 * 4. BrandReveal        — Kinetic typography marquee
 * 5. Sections           — New Arrivals, Special Offers, Store Experience, Visit Us
 * 6. Contact            — CTA + directions
 * 7. Footer
 */
export default function Home() {
  return (
    <>
      <Journey />
      <ImageStory />
      <FeaturedFavourites />
      <BrandReveal />
      <Sections />
      <Contact />
      <Footer />
    </>
  );
}

