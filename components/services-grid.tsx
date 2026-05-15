import Image from 'next/image'
import { Wine, GlassWater, Truck, Calendar, Store, Gift } from 'lucide-react'

const services = [
  {
    icon: Wine,
    image: '/images/wine-collection.jpg',
    title: 'Premium Wines',
    description: 'An exquisite collection of fine wines sourced from the world\'s most renowned vineyards. From bold reds to crisp whites, discover your perfect pour.',
    features: ['French Bordeaux', 'Italian Prosecco', 'South African Varietals', 'Premium Champagnes'],
  },
  {
    icon: GlassWater,
    image: '/images/spirits-display.jpg',
    title: 'Luxury Spirits',
    description: 'Exceptional spirits that define sophistication. Our collection includes aged whiskeys, premium vodkas, fine cognacs, and artisanal gins.',
    features: ['Single Malt Whiskey', 'Premium Vodka', 'Aged Cognac', 'Craft Gin'],
  },
  {
    icon: Truck,
    image: '/images/vineyard.jpg',
    title: 'Wholesale & Distribution',
    description: 'Reliable wholesale services for hotels, restaurants, bars, and retailers across Nigeria. Competitive pricing with guaranteed authenticity.',
    features: ['Bulk Orders', 'Competitive Pricing', 'Reliable Delivery', 'Trade Accounts'],
  },
  {
    icon: Calendar,
    image: '/images/wine-tasting.jpg',
    title: 'Tasting Events',
    description: 'Exclusive wine and spirits tasting experiences for corporate events, private parties, and special occasions. Let us elevate your event.',
    features: ['Corporate Events', 'Private Tastings', 'Wedding Services', 'Product Launches'],
  },
  {
    icon: Store,
    image: '/images/hero-wine.jpg',
    title: 'Retail Services',
    description: 'Visit our store in Lagos for a personalized shopping experience. Our expert staff will help you find the perfect bottle for any occasion.',
    features: ['Expert Guidance', 'Gift Wrapping', 'Custom Orders', 'Personal Recommendations'],
  },
  {
    icon: Gift,
    image: '/images/gallery/champagne.jpg',
    title: 'Corporate Gifts',
    description: 'Impress your clients and partners with premium gift packages. We offer customized corporate gifting solutions with branded packaging options.',
    features: ['Custom Packaging', 'Bulk Gifting', 'Premium Selection', 'Delivery Service'],
  },
]

export function ServicesGrid() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card border border-primary/10 relative overflow-hidden transition-all duration-500 hover:border-primary/40 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(212,175,55,0.05)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Top Border Animation */}
              <span className="absolute top-0 left-0 w-full h-[3px] bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-10" />
              
              {/* Service Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                <div className="absolute bottom-4 left-6">
                  <service.icon className="w-10 h-10 md:w-12 md:h-12 text-primary" strokeWidth={1} />
                </div>
              </div>
              
              <div className="p-6 md:p-8">
                <h3 className="text-lg md:text-xl tracking-[2px] text-foreground mb-4 font-semibold">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
