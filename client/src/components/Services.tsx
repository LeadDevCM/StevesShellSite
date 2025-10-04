import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Fuel, Wrench, Timer, Flame, ShieldCheck, Users } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Auto Repair",
    description: "Expert mechanics providing honest and reliable car repairs for all makes and models",
  },
  {
    icon: Timer,
    title: "Tire Services",
    description: "Complete tire services including installation, rotation, balancing, and repair",
  },
  {
    icon: ShieldCheck,
    title: "Vehicle Inspections",
    description: "Thorough vehicle safety inspections to keep you safe on the road",
  },
  {
    icon: Flame,
    title: "Propane",
    description: "Propane refill and exchange services available",
  },
  {
    icon: Fuel,
    title: "Quality Fuel",
    description: "Shell premium and regular gasoline options",
  },
  {
    icon: Users,
    title: "Family Service",
    description: "Never upsell, just honest and fair service for locals and travelers alike",
  },
];

export default function Services() {
  return (
    <section className="py-16 lg:py-24 bg-background" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
            Everything you need for a quick stop
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all duration-200"
              data-testid={`card-service-${index}`}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground" data-testid={`text-service-description-${index}`}>
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
