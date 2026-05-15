import { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { AboutContent } from '@/components/about-content'
import { TeamSection } from '@/components/team-section'
import { ValuesSection } from '@/components/values-section'

export const metadata: Metadata = {
  title: 'About Us | FROST WINERY AND SPIRITS',
  description: 'Learn about FROST Winery and Spirits - our story, mission, and commitment to delivering premium spirits and fine wines in Nigeria.',
}

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="About Us" 
        subtitle="Our Story of Excellence"
        description="Discover the passion and dedication behind FROST Winery and Spirits"
      />
      <AboutContent />
      <ValuesSection />
      <TeamSection />
    </>
  )
}
