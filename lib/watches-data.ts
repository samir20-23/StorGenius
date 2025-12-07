export interface Watch {
  id: string
  slug: string
  name: string
  brand: string
  price: number
  salePrice?: number
  stock: number
  description: string
  images: string[]
  tags: string[]
  sku: string
  featured?: boolean
  popular?: boolean
}

export const watches: Watch[] = [
  {
    id: "1",
    slug: "rolex-submariner-gold",
    name: "Submariner Gold Edition",
    brand: "Rolex",
    price: 12500,
    stock: 5,
    description:
      "The Rolex Submariner is a legendary diving watch, known for its precision and luxury. This gold edition features an 18k gold case with a stunning blue dial.",
    images: ["/luxury-gold-rolex-submariner-watch.jpg"],
    tags: ["luxury", "diving", "gold"],
    sku: "ROL-SUB-001",
    featured: true,
    popular: true,
  },
  {
    id: "2",
    slug: "omega-seamaster-blue",
    name: "Seamaster Professional",
    brand: "Omega",
    price: 5200,
    salePrice: 4800,
    stock: 12,
    description:
      "The Omega Seamaster Professional is the watch of choice for those who demand precision. Features a ceramic bezel and co-axial escapement.",
    images: ["/omega-seamaster-blue-dial-professional-watch.jpg"],
    tags: ["professional", "diving", "ceramic"],
    sku: "OMG-SEA-002",
    featured: true,
  },
  {
    id: "3",
    slug: "tag-heuer-carrera",
    name: "Carrera Chronograph",
    brand: "Tag Heuer",
    price: 3800,
    stock: 8,
    description:
      "The TAG Heuer Carrera is a racing-inspired chronograph with a sleek design. Perfect for those who appreciate motorsport heritage.",
    images: ["/tag-heuer-carrera-chronograph-racing-watch.jpg"],
    tags: ["racing", "chronograph", "sport"],
    sku: "TAG-CAR-003",
    popular: true,
  },
  {
    id: "4",
    slug: "patek-philippe-nautilus",
    name: "Nautilus Steel",
    brand: "Patek Philippe",
    price: 35000,
    stock: 2,
    description:
      "The Patek Philippe Nautilus is an icon of luxury watchmaking. This steel version features the distinctive porthole design.",
    images: ["/patek-philippe-nautilus-steel-luxury-watch.jpg"],
    tags: ["luxury", "steel", "iconic"],
    sku: "PAT-NAU-004",
    featured: true,
  },
  {
    id: "5",
    slug: "audemars-royal-oak",
    name: "Royal Oak Offshore",
    brand: "Audemars Piguet",
    price: 28000,
    salePrice: 25500,
    stock: 3,
    description:
      "The Audemars Piguet Royal Oak Offshore is a bold statement piece. Features an octagonal bezel and 'Grande Tapisserie' dial.",
    images: ["/audemars-piguet-royal-oak-offshore-luxury-watch.jpg"],
    tags: ["luxury", "sport", "bold"],
    sku: "AUD-ROY-005",
    popular: true,
  },
  {
    id: "6",
    slug: "breitling-navitimer",
    name: "Navitimer B01",
    brand: "Breitling",
    price: 8500,
    stock: 6,
    description:
      "The Breitling Navitimer is the quintessential pilot's watch. Features an iconic slide rule bezel and in-house chronograph movement.",
    images: ["/breitling-navitimer-pilot-chronograph-watch.jpg"],
    tags: ["pilot", "chronograph", "aviation"],
    sku: "BRE-NAV-006",
    featured: true,
  },
  {
    id: "7",
    slug: "cartier-santos",
    name: "Santos de Cartier",
    brand: "Cartier",
    price: 7200,
    stock: 9,
    description:
      "The Cartier Santos is one of the first modern wristwatches. Features an elegant square case with exposed screws.",
    images: ["/cartier-santos-elegant-square-watch.jpg"],
    tags: ["elegant", "classic", "dress"],
    sku: "CAR-SAN-007",
  },
  {
    id: "8",
    slug: "iwc-portugieser",
    name: "Portugieser Automatic",
    brand: "IWC",
    price: 9800,
    salePrice: 9200,
    stock: 4,
    description:
      "The IWC Portugieser is a refined dress watch with a clean dial and Arabic numerals. Perfect for the discerning gentleman.",
    images: ["/iwc-portugieser-automatic-dress-watch.jpg"],
    tags: ["dress", "automatic", "refined"],
    sku: "IWC-POR-008",
    popular: true,
  },
]

export function getWatchBySlug(slug: string): Watch | undefined {
  return watches.find((w) => w.slug === slug)
}

export function getFeaturedWatches(): Watch[] {
  return watches.filter((w) => w.featured)
}

export function getPopularWatches(): Watch[] {
  return watches.filter((w) => w.popular)
}

export function getAllBrands(): string[] {
  return [...new Set(watches.map((w) => w.brand))]
}
