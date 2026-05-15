"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-wine.jpg"
          alt="Luxury wine cellar"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
      </div>
      
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)
          `
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 md:px-10 max-w-4xl mx-auto">
        <p className="text-xs md:text-sm tracking-[6px] md:tracking-[8px] text-primary mb-6 md:mb-8 uppercase font-light animate-fadeIn">
          Premium Spirits & Fine Wines
        </p>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[6px] md:tracking-[10px] text-foreground mb-4 leading-tight animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          FROST
          <span className="block text-xl sm:text-2xl md:text-3xl tracking-[10px] md:tracking-[15px] text-primary font-light mt-3 md:mt-4">
            WINERY & SPIRITS
          </span>
        </h1>
        
        <p className="text-base md:text-lg text-muted-foreground tracking-[2px] md:tracking-[4px] max-w-xl mx-auto mb-10 md:mb-14 font-light leading-relaxed animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          Experience luxury in every bottle. Crafted for those who appreciate distinction.
        </p>
        
        <div className="animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          <Link
            href="/services"
            className="group relative inline-block px-10 md:px-14 py-4 md:py-5 border-2 border-primary text-primary text-xs md:text-sm tracking-[3px] md:tracking-[4px] uppercase overflow-hidden transition-colors duration-400 hover:text-background"
          >
            <span className="relative z-10">Explore Our Collection</span>
            <span className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400" />
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-primary animate-float">
        <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" />
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}
