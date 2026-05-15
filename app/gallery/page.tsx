import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { GalleryGrid } from '@/components/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery | FROST Winery & Spirits',
  description: 'Browse our collection of premium wines and spirits popular in Nigeria. Explore Hennessy, Remy Martin, Johnnie Walker, and more.',
}

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background">
      <PageHeader
        title="Our Gallery"
        subtitle="Premium Collection"
        description="Explore our curated selection of Nigeria's most popular wines and spirits"
      />
      <GalleryGrid />
    </main>
  )
}
