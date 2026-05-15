export function MapSection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 bg-card">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Find Us</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[4px] text-foreground mb-5">
            OUR LOCATION
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Map Container */}
        <div className="relative border border-primary/20 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.0583424168!2d3.316!3d6.4667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8b2ae68280c1%3A0xdc9e87a367c3d9cb!2sTrade%20Fair%20Complex%2C%20Lagos!5e0!3m2!1sen!2sng!4v1710000000000!5m2!1sen!2sng"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-500"
            title="FROST Winery and Spirits Location"
          />
          
          {/* Overlay Info Card */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-sm bg-background/95 backdrop-blur-sm border border-primary/30 p-6">
            <h3 className="text-lg font-semibold text-primary tracking-[2px] mb-3">
              FROST WINERY & SPIRITS
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Call park plaza, Trade Fair Complex,<br />
              Lagos 100242, Lagos
            </p>
            <a
              href="https://maps.google.com/?q=Trade+Fair+Complex+Lagos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-primary text-xs tracking-[2px] uppercase hover:underline"
            >
              Get Directions &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
