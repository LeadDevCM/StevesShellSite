import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import VideoShowcase from "@/components/VideoShowcase";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" id="home">
      <Navigation />
      <Hero />
      <Services />
      <Reviews />
      <VideoShowcase />
      <Gallery />
      <Location />
      <Footer />
    </div>
  );
}
