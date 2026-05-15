import Image from 'next/image'
import { Wine, GlassWater, Truck, Calendar } from 'lucide-react'

const services = [
  {
    icon: Wine,
    image: '/images/wine-collection.jpg',
    title: 'Premium Wines',
    description: 'Curated selection of the finest wines from renowned vineyards around the world.',
  },
  {
    icon: GlassWater,
    image: '/images/spirits-display.jpg',
    title: 'Luxury Spirits',
    description: 'Exceptional spirits crafted with tradition and perfected through time.',
  },
  {
    icon: Truck,
    image: '/images/vineyard.jpg',
    title: 'Wholesale Distribution',
    description: 'Reliable wholesale and distribution services for businesses across Nigeria.',
  },
  {
    icon: Calendar,
    image: '/images/wine-tasting.jpg',
    title: 'Tasting Events',
    description: 'Exclusive tasting experiences for connoisseurs and corporate gatherings.',
  },
]

export function FeaturedSection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">What We Offer</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-5">
            OUR SERVICES
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-primary/10 text-center relative overflow-hidden transition-all duration-500 hover:border-primary/40 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(212,175,55,0.05)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Border Animation */}
              <span className="absolute top-0 left-0 w-full h-[3px] bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10" />
              
              {/* Service Image */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>
              
              <div className="p-6 md:p-8">
                <service.icon className="w-10 h-10 md:w-12 md:h-12 text-primary mx-auto mb-4" strokeWidth={1} />
                <h3 className="text-lg md:text-xl tracking-[2px] md:tracking-[3px] text-foreground mb-4 font-semibold">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
