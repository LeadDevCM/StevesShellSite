import { Button } from "@/components/ui/button";
import { MapPin, Phone } from "lucide-react";
import heroImage from "@assets/Shell pecten logo on refueling station-1_1759534314967.jpg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center text-white">
        <h1 className="text-5xl lg:text-7xl font-bold mb-6" data-testid="text-hero-title">
          Welcome to Steve's Shell
        </h1>
        <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto text-white/95" data-testid="text-hero-subtitle">
          Small old school style shop with reputable mechanics - honest, fair, and friendly service
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center items-center mb-8">
          <div className="flex items-center gap-2 text-lg">
            <MapPin className="w-5 h-5" />
            <span data-testid="text-hero-location">Cedar City, UT • Auto Repair & Gas</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            variant="destructive" 
            size="lg"
            onClick={() => scrollToSection('location')}
            data-testid="button-get-directions"
            className="text-lg px-8"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Get Directions
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => scrollToSection('services')}
            data-testid="button-view-services"
            className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
          >
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}
