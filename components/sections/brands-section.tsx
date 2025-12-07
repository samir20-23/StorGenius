import { getAllBrands } from "@/lib/watches-data"

export function BrandsSection() {
  const brands = getAllBrands()

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Prestigious Brands</h2>
          <p className="text-muted-foreground">We partner with the world&apos;s finest watchmakers</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {brands.map((brand) => (
            <div
              key={brand}
              className="glass rounded-2xl px-8 py-6 hover:bg-primary/10 transition-colors cursor-pointer"
            >
              <span className="text-lg md:text-xl font-semibold text-foreground/80 hover:text-foreground transition-colors">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
