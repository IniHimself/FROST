import { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ContactSection } from '@/components/contact-section'
import { MapSection } from '@/components/map-section'

export const metadata: Metadata = {
  title: 'Contact Us | FROST WINERY AND SPIRITS',
  description: 'Get in touch with FROST Winery and Spirits. Visit our store in Lagos or contact us for wholesale inquiries, tasting events, and more.',
}

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        title="Contact Us" 
        subtitle="Get In Touch"
        description="We&apos;d love to hear from you"
      />
      <ContactSection />
      <MapSection />
    </>
  )
}
