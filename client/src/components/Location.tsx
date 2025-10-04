import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Location() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30" id="location">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-location-title">
            Visit Us Today
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-location-subtitle">
            Easy to find, easy to fuel up
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <Card className="h-full overflow-hidden">
              <div className="relative w-full h-[400px] lg:h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3090.7!2d-113.062!3d37.677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80b54c3e3e3e3e3e%3A0x0!2s195+S+Main+St%2C+Cedar+City%2C+UT+84720!5e0!3m2!1sen!2sus!4v1234567890"
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  data-testid="map-embed"
                />
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                <div>
                  <Badge className="mb-4 bg-chart-4 text-white" data-testid="badge-status">
                    Open Now
                  </Badge>
                  <h3 className="text-2xl font-bold mb-6" data-testid="text-store-info-title">
                    Store Information
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Address</p>
                      <p className="text-muted-foreground" data-testid="text-address">
                        195 S Main St<br />
                        Cedar City, UT 84720
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <a 
                        href="tel:+14355868164" 
                        className="text-primary hover:underline"
                        data-testid="link-phone"
                      >
                        (435) 586-8164
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold mb-1">Hours</p>
                      <div className="text-muted-foreground space-y-1" data-testid="text-hours">
                        <p>Monday - Saturday: 7:00 AM - 7:00 PM</p>
                        <p>Sunday: 10:00 AM - 4:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full" 
                  variant="default"
                  onClick={() => window.open('https://www.google.com/maps/place/195+S+Main+St,+Cedar+City,+UT+84720', '_blank')}
                  data-testid="button-open-maps"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Open in Google Maps
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
