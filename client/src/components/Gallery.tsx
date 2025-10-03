import image1 from "@assets/Shell pecten logo on refueling station-1_1759534314967.jpg";
import image2 from "@assets/Shell pecten logo on refueling station-2_1759534314967.jpg";
import image3 from "@assets/Shell pecten logo on refueling station-3_1759534314967.jpg";
import image4 from "@assets/Shell pecten logo on refueling station-4_1759534314967.jpg";
import image5 from "@assets/Shell pecten logo on refueling station-5_1759534314967.jpg";
import image6 from "@assets/Shell pecten logo on refueling station_1759534314967.jpg";

const images = [
  { src: image1, alt: "Shell gas station at dusk" },
  { src: image2, alt: "Shell pecten logo canopy" },
  { src: image3, alt: "Shell station exterior view" },
  { src: image4, alt: "Shell station canopy detail" },
  { src: image5, alt: "Shell branding on canopy" },
  { src: image6, alt: "Shell logo illuminated" },
];

export default function Gallery() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-gallery-title">
            Our Station
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-gallery-subtitle">
            Clean, modern facilities you can count on
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-video overflow-hidden rounded-xl shadow-md hover-elevate transition-all duration-300"
              data-testid={`img-gallery-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
