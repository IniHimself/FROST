import Link from 'next/link'

export function CTASection() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 relative overflow-hidden bg-[linear-gradient(135deg,#0A0A0A_0%,#1A1A0A_50%,#0A0A0A_100%)]">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 30% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 70% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 50%)
          `
        }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Get In Touch</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-6">
          READY TO EXPERIENCE LUXURY?
        </h2>
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          Contact us today to discuss your requirements or visit our store in Lagos 
          to explore our premium collection in person.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="group relative inline-block px-10 md:px-14 py-4 md:py-5 border-2 border-primary text-primary text-xs md:text-sm tracking-[3px] md:tracking-[4px] uppercase overflow-hidden transition-colors duration-400 hover:text-background"
          >
            <span className="relative z-10">Contact Us</span>
            <span className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
          </Link>
          
          <a
            href="tel:08056312952"
            className="inline-block px-10 md:px-14 py-4 md:py-5 bg-primary text-background text-xs md:text-sm tracking-[3px] md:tracking-[4px] uppercase transition-all duration-300 hover:bg-primary/90"
          >
            Call Now
          </a>
        </div>
      </div>
    </section>
  )
}
