import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import LookbookGallery from "@/components/LookbookGallery";
import WhyVisit from "@/components/WhyVisit";
import VisitStore from "@/components/VisitStore";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <LookbookGallery />
      <WhyVisit />
      <VisitStore />
      <Footer />
    </>
  );
}
