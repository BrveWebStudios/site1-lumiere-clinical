import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Team from "@/components/Team";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import StickyBookBar from "@/components/StickyBookBar";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Services />
      <Gallery />
      <Team />
      <Reviews />
      <FAQ />
      <Location />
      <Footer />
      <StickyBookBar />
    </main>
  );
}
