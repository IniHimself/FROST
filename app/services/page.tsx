import { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { ServicesGrid } from '@/components/services-grid'
import { ProductsShowcase } from '@/components/products-showcase'
import { CTASection } from '@/components/cta-section'

export const metadata: Metadata = {
  title: 'Our Services | FROST WINERY AND SPIRITS',
  description: 'Explore our premium services including wholesale distribution, tasting events, and curated wine and spirits collections.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader 
        title="Our Services" 
        subtitle="What We Offer"
        description="Premium spirits and fine wines with exceptional service"
      />
      <ServicesGrid />
      <ProductsShowcase />
      <CTASection />
    </>
  )
}
