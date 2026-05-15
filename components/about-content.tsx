import Image from 'next/image'

export function AboutContent() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 overflow-hidden border border-primary/20">
              <Image
                src="/images/winery-founder.jpg"
                alt="FROST Winery Founder"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6 w-full h-full border border-primary/30 -z-10" />
          </div>

          {/* Content - This section is designed to be easily editable */}
          <div className="order-1 lg:order-2">
            <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our Heritage</p>
            
            {/* Founder's Story - Easily Editable Section */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-[3px] text-primary mb-6">
              The Founder&apos;s Vision
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                FROST Winery and Spirits was born from a singular vision: to bring the finest 
                spirits and wines to discerning consumers in Nigeria. Our founder recognized 
                a gap in the market for authentic, premium beverages and set out to fill it 
                with unwavering dedication to quality.
              </p>
              
              <p>
                What started as a small venture has grown into one of the most trusted names 
                in the spirits industry. Our commitment to sourcing only the finest products 
                from renowned distilleries and vineyards around the world has earned us the 
                trust of thousands of satisfied customers.
              </p>
              
              <p>
                At FROST, we believe that every bottle tells a story. From the careful selection 
                of grapes in sun-drenched vineyards to the precise aging process in oak barrels, 
                we ensure that every product we offer meets our exacting standards of excellence.
              </p>
            </div>

            {/* Company Mission - Easily Editable */}
            <div className="mt-10 p-6 md:p-8 bg-card border-l-4 border-primary">
              <h3 className="text-lg md:text-xl font-semibold text-primary tracking-[2px] mb-4">
                Our Mission
              </h3>
              <p className="text-muted-foreground leading-relaxed italic">
                &ldquo;To deliver unparalleled quality and service, ensuring every customer 
                experiences the true essence of luxury with every bottle they choose from 
                FROST Winery and Spirits.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* History Timeline Section */}
        <div className="mt-20 md:mt-32">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[4px] text-foreground mb-5">
              WINERY HISTORY
            </h2>
            <div className="w-16 h-[2px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Milestone 1 */}
            <div className="text-center p-8 border border-primary/15 bg-card">
              <span className="text-4xl md:text-5xl font-bold text-primary block mb-4">2015</span>
              <h3 className="text-lg tracking-[2px] text-foreground mb-3">The Beginning</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                FROST Winery and Spirits was established in Lagos, starting with a curated 
                selection of premium wines and spirits.
              </p>
            </div>

            {/* Milestone 2 */}
            <div className="text-center p-8 border border-primary/15 bg-card">
              <span className="text-4xl md:text-5xl font-bold text-primary block mb-4">2018</span>
              <h3 className="text-lg tracking-[2px] text-foreground mb-3">Expansion</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Expanded operations to serve wholesale clients and established partnerships 
                with international distributors.
              </p>
            </div>

            {/* Milestone 3 */}
            <div className="text-center p-8 border border-primary/15 bg-card">
              <span className="text-4xl md:text-5xl font-bold text-primary block mb-4">2024</span>
              <h3 className="text-lg tracking-[2px] text-foreground mb-3">Today</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Now serving thousands of clients across Nigeria with an extensive portfolio 
                of over 500 premium products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
