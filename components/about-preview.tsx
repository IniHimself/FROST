import Link from 'next/link'
import Image from 'next/image'

const stats = [
  { number: '10+', label: 'Years Experience' },
  { number: '500+', label: 'Products' },
  { number: '1K+', label: 'Happy Clients' },
]

export function AboutPreview() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 bg-card">
      <div className="max-w-[1300px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] w-full max-w-lg mx-auto lg:mx-0 overflow-hidden border border-primary/20">
              <Image
                src="/images/wine-collection.jpg"
                alt="Premium wine collection"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute top-4 left-4 md:top-6 md:left-6 w-full h-full border border-primary/30 -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our Story</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[3px] md:tracking-[4px] text-primary mb-6">
              A Legacy of Excellence
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Founded with a passion for exceptional spirits and fine wines, FROST Winery and Spirits 
              has grown to become a premier destination for discerning connoisseurs in Nigeria.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our commitment to quality, authenticity, and customer satisfaction drives everything 
              we do. We carefully curate our collection to ensure every bottle tells a story of 
              craftsmanship and distinction.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 md:p-5 border border-primary/15"
                >
                  <span className="block text-2xl md:text-3xl lg:text-4xl text-primary font-bold">
                    {stat.number}
                  </span>
                  <span className="text-[10px] md:text-xs tracking-[2px] md:tracking-[3px] text-muted-foreground mt-2 block uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="group relative inline-block px-8 md:px-10 py-4 border-2 border-primary text-primary text-xs tracking-[3px] md:tracking-[4px] uppercase overflow-hidden transition-colors duration-400 hover:text-background"
            >
              <span className="relative z-10">Learn More</span>
              <span className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
