"use client"

import { Star } from 'lucide-react'

const testimonials = [
  {
    stars: 5,
    text: "FROST has consistently delivered exceptional quality. Their selection of wines is unmatched in Lagos.",
    author: "Chief Adebayo O.",
    role: "Business Owner"
  },
  {
    stars: 5,
    text: "The wholesale service is impeccable. Reliable delivery and authentic products every single time.",
    author: "Mrs. Folake A.",
    role: "Hotel Manager"
  },
  {
    stars: 5,
    text: "Their tasting events are a class apart. A truly luxurious experience for wine enthusiasts.",
    author: "Dr. Chukwu E.",
    role: "Wine Connoisseur"
  },
  {
    stars: 5,
    text: "Professional service and premium quality products. FROST is our trusted spirits partner.",
    author: "Alhaji Musa K.",
    role: "Event Planner"
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Testimonials</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-5">
            WHAT CLIENTS SAY
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        {/* Testimonials Slider */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-thin scrollbar-track-background scrollbar-thumb-primary">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="min-w-[300px] md:min-w-[350px] bg-card p-8 md:p-10 border border-primary/10 snap-start flex-shrink-0"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              
              <p className="text-muted-foreground italic leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              
              <div>
                <span className="text-primary text-sm tracking-[2px] block">
                  {testimonial.author}
                </span>
                <span className="text-muted-foreground text-xs tracking-[1px]">
                  {testimonial.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
