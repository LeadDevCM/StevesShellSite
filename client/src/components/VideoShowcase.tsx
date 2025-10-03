export default function VideoShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-destructive" id="video">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" data-testid="text-video-title">
            Experience Shell Quality
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto" data-testid="text-video-subtitle">
            Discover what makes Shell fuel and service stand out
          </p>
        </div>
        
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-xl shadow-2xl"
            src="https://www.youtube.com/embed/P39l8MNQ5sQ"
            title="Shell Showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            data-testid="video-showcase"
          />
        </div>
      </div>
    </section>
  );
}
