import { Award, Shield, Heart, Gem } from 'lucide-react'

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We pursue excellence in every aspect of our business, from product selection to customer service.',
  },
  {
    icon: Shield,
    title: 'Authenticity',
    description: 'Every product we offer is guaranteed authentic, sourced directly from trusted producers.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Our love for fine spirits and wines drives us to share the best with our customers.',
  },
  {
    icon: Gem,
    title: 'Quality',
    description: 'We never compromise on quality, ensuring only premium products reach our clients.',
  },
]

export function ValuesSection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 bg-card">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our Principles</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-5">
            CORE VALUES
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((value) => (
            <div
              key={value.title}
              className="group text-center p-8 md:p-10 border border-primary/10 bg-background transition-all duration-500 hover:border-primary/40 hover:-translate-y-2"
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-primary/30 flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                <value.icon className="w-8 h-8 text-primary" strokeWidth={1} />
              </div>
              <h3 className="text-lg md:text-xl tracking-[2px] text-foreground mb-4 font-semibold">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
