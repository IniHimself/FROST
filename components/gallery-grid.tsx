"use client"

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    name: "Baron D'Arignac ICE",
    category: 'Champagne',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/BARON%20D%27%20ARIGNAC-A8I9pJ8wkAeXXqoVFxxAy9ivzw1LSN.jpeg',
    description: 'A refreshing French Demi-Sec sparkling wine, best served on ice. Established in 1979, perfect for celebrations.',
    origin: 'France',
  },
  {
    id: 2,
    name: 'The Glenlivet Collection',
    category: 'Whisky',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/THE%20GLENLIVET-29VIWR0tg9a1gQvb0aG0DESIAFR8kH.jpeg',
    description: 'Premium single malt Scotch whisky collection featuring 12, 15, 18, and 21 year expressions. Smooth and refined.',
    origin: 'Scotland',
  },
  {
    id: 3,
    name: 'Calvet Sauternes',
    category: 'Wine',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CALVET%20SAUTERNES-e0aYXZYknZJdEaSZ4Jy6m340XzXfCO.jpeg',
    description: 'An exquisite French dessert wine from the Reserve du Ciron Collection. Golden nectar with honeyed sweetness.',
    origin: 'France',
  },
  {
    id: 4,
    name: 'Jameson Stout Edition',
    category: 'Whisky',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/JAMESON%20STOUT%20EDITION%20-EZ0uazIfAGpRHDs5BAQhZM4iHiiH1b.jpeg',
    description: 'Irish whiskey finished in craft beer barrels, offering unique notes of cocoa and butterscotch. Triple distilled since 1780.',
    origin: 'Ireland',
  },
  {
    id: 5,
    name: 'Chivas Regal 18',
    category: 'Whisky',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image%20%281%29-VCeK1WSsu0b1BRwUdcyB4OcDHgBt6t.png',
    description: 'A luxurious 18-year-old blended Scotch whisky with rich flavors of dried fruits, chocolate, and elegant smokiness.',
    origin: 'Scotland',
  },
  {
    id: 6,
    name: 'Hennessy VS Cognac',
    category: 'Cognac',
    image: '/images/gallery/hennessy.jpg',
    description: 'The world\'s best-selling cognac, known for its rich and robust flavor profile.',
    origin: 'France',
  },
  {
    id: 7,
    name: 'Remy Martin VSOP',
    category: 'Cognac',
    image: '/images/gallery/remy-martin.jpg',
    description: 'A premium cognac with notes of vanilla, stone fruit, and subtle licorice.',
    origin: 'France',
  },
  {
    id: 8,
    name: 'Johnnie Walker Black Label',
    category: 'Whisky',
    image: '/images/gallery/johnnie-walker.jpg',
    description: 'An iconic blended Scotch whisky with deep, complex flavors and a smooth finish.',
    origin: 'Scotland',
  },
  {
    id: 9,
    name: 'Martell VS Cognac',
    category: 'Cognac',
    image: '/images/gallery/martell.jpg',
    description: 'A distinguished cognac with fruity and woody notes, crafted since 1715.',
    origin: 'France',
  },
  {
    id: 10,
    name: 'Ciroc Premium Vodka',
    category: 'Vodka',
    image: '/images/gallery/ciroc.jpg',
    description: 'A luxury vodka distilled from French grapes, known for its smooth, silky taste.',
    origin: 'France',
  },
  {
    id: 11,
    name: 'Baileys Irish Cream',
    category: 'Liqueur',
    image: '/images/gallery/baileys.jpg',
    description: 'The original Irish cream liqueur, blending whiskey with fresh cream and cocoa.',
    origin: 'Ireland',
  },
  {
    id: 12,
    name: 'Four Cousins Red Wine',
    category: 'Wine',
    image: '/images/gallery/four-cousins.jpg',
    description: 'A beloved South African wine known for its smooth, fruity taste and exceptional quality.',
    origin: 'South Africa',
  },
]

const categories = ['All', 'Wine', 'Cognac', 'Whisky', 'Vodka', 'Champagne', 'Liqueur']

type GalleryItem = typeof galleryItems[0]

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const filteredItems = activeCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory)

  return (
    <section className="py-20 md:py-32 px-6 md:px-10">
      <div className="max-w-[1300px] mx-auto">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs tracking-[2px] uppercase border transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-background border-primary'
                  : 'bg-transparent text-muted-foreground border-primary/30 hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-primary/15 bg-card transition-all duration-500 group-hover:border-primary/40">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-[10px] tracking-[3px] text-primary uppercase block mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-lg tracking-[1px] text-foreground font-semibold">
                    {item.name}
                  </h3>
                </div>
              </div>
              
              {/* Static Label */}
              <div className="mt-4 text-center">
                <h3 className="text-sm tracking-[2px] text-foreground font-medium mb-1">
                  {item.name}
                </h3>
                <span className="text-xs tracking-[2px] text-primary uppercase">
                  {item.origin}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedItem && (
          <div 
            className="fixed inset-0 bg-background/95 backdrop-blur-xl z-[1000] flex items-center justify-center p-6"
            onClick={() => setSelectedItem(null)}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-6 right-6 text-primary hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="w-8 h-8" />
            </button>
            
            <div 
              className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-primary/30">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="flex flex-col justify-center">
                <span className="text-xs tracking-[4px] text-primary uppercase mb-4">
                  {selectedItem.category}
                </span>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-[3px] text-foreground mb-4">
                  {selectedItem.name}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {selectedItem.description}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">Origin:</span>
                  <span className="text-sm text-primary tracking-[2px]">{selectedItem.origin}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
