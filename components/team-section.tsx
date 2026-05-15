import { User } from 'lucide-react'

const team = [
  {
    name: 'The Founder',
    role: 'Chief Executive Officer',
    description: 'Visionary leader with over 15 years in the spirits industry.',
  },
  {
    name: 'Head of Operations',
    role: 'Operations Director',
    description: 'Ensuring seamless logistics and customer satisfaction.',
  },
  {
    name: 'Lead Sommelier',
    role: 'Wine Curator',
    description: 'Expert in selecting the finest wines from around the world.',
  },
]

export function TeamSection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our People</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-5">
            THE TEAM
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {team.map((member) => (
            <div
              key={member.name}
              className="group text-center"
            >
              {/* Avatar Placeholder */}
              <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 border border-primary/30 flex items-center justify-center bg-card group-hover:bg-primary/10 transition-colors duration-300">
                <User className="w-12 h-12 md:w-16 md:h-16 text-primary/50" strokeWidth={1} />
              </div>
              
              <h3 className="text-lg md:text-xl tracking-[2px] text-foreground mb-2 font-semibold">
                {member.name}
              </h3>
              <p className="text-primary text-xs tracking-[2px] uppercase mb-4">
                {member.role}
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
