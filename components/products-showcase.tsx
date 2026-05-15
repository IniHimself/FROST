import Image from 'next/image'

const products = [
  {
    category: 'Red Wines',
    image: '/images/gallery/baron-wine.jpg',
    items: ['Cabernet Sauvignon', 'Merlot', 'Pinot Noir', 'Shiraz'],
  },
  {
    category: 'White Wines',
    image: '/images/gallery/four-cousins.jpg',
    items: ['Chardonnay', 'Sauvignon Blanc', 'Riesling', 'Pinot Grigio'],
  },
  {
    category: 'Premium Cognac',
    image: '/images/gallery/hennessy.jpg',
    items: ['Hennessy', 'Remy Martin', 'Martell', 'Courvoisier'],
  },
  {
    category: 'Fine Whisky',
    image: '/images/gallery/johnnie-walker.jpg',
    items: ['Single Malt', 'Bourbon', 'Irish Whiskey', 'Japanese Whisky'],
  },
]

export function ProductsShowcase() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-10 bg-card">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-xs tracking-[6px] text-primary uppercase mb-5">Our Collection</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-[4px] md:tracking-[6px] text-foreground mb-5">
            PRODUCT CATEGORIES
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Explore our extensive collection of premium wines and spirits, carefully curated 
            to meet the highest standards of quality and authenticity.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <div
              key={product.category}
              className="group text-center border border-primary/15 bg-background transition-all duration-500 hover:border-primary/40 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.category}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              
              <div className="p-6 md:p-8">
                <h3 className="text-lg md:text-xl tracking-[2px] text-primary mb-4 font-semibold">
                  {product.category}
                </h3>
                
                <ul className="space-y-2">
                  {product.items.map((item) => (
                    <li key={item} className="text-muted-foreground text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
