import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "Great service very polite and professional",
    vehicle: "2007 Chevrolet Impala",
    date: "January 2026",
    rating: 5,
  },
  {
    text: "Fred and his team at Steve's Shell is the most honest mechanics I've ever seen, 5 stars!",
    vehicle: "2013 Chevrolet Cruze",
    date: "January 2026",
    rating: 5,
  },
  {
    text: "Great service and friendly staff members. I recommend anyone passing through Cedar City to stop in, fuel up and pay a visit.",
    vehicle: "2024 GMC Sierra",
    date: "November 2025",
    rating: 5,
  },
  {
    text: "Fred and his team are absolutely amazing. I've been going to them for years.",
    vehicle: "2013 Chevrolet Cruze",
    date: "November 2025",
    rating: 5,
  },
  {
    text: "On time, great service! I was happy with my service.",
    vehicle: "2022 Hyundai Tucson",
    date: "October 2025",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-reviews-title">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <StarRating rating={5} />
            <span className="text-lg font-semibold text-foreground" data-testid="text-reviews-rating">4.8 out of 5</span>
          </div>
          <p className="text-muted-foreground" data-testid="text-reviews-subtitle">
            Based on 100+ verified reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="hover-elevate transition-all duration-200"
              data-testid={`card-review-${index}`}
            >
              <CardContent className="pt-6">
                <StarRating rating={review.rating} />
                <p className="mt-4 text-foreground leading-relaxed" data-testid={`text-review-${index}`}>
                  "{review.text}"
                </p>
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-medium text-muted-foreground" data-testid={`text-review-vehicle-${index}`}>
                    {review.vehicle} Owner
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-review-date-${index}`}>
                    {review.date}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps/place/Steve's+Shell/@37.6716,-113.0625,17z"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
            data-testid="link-all-reviews"
          >
            See all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
