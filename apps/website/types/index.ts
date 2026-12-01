export type Company = {
  name: string
  tagline: string
  phone: string
  email: string
  address: string
  logoUrl: string
  whatsapp: string
  about: string
  heroHeading: string
  heroSubheading: string
}

export type ProductSpec = {
  label: string
  value: string | number
}

// Cars are products in the "cars" category; their details live in specs
export type Product = {
  id: string
  slug: string
  name: string
  category: string          // e.g. "Generators", "Lighting", "Electronics"
  categorySlug: string
  price: number | null      // null = price on request
  currency: string          // e.g. "USD", "GHS"
  images: string[]
  specs: ProductSpec[]
  features: string[]
  description: string
  available: boolean
  leadTime: string | null   // set for items imported to order, e.g. "4–6 weeks"
}
