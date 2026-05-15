import { HeroSection } from '@/components/hero-section'
import { FeaturedSection } from '@/components/featured-section'
import { AboutPreview } from '@/components/about-preview'
import { TestimonialsSection } from '@/components/testimonials-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <AboutPreview />
      <TestimonialsSection />
    </>
  )
}
