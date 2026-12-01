export type Company = {
  name: string
  tagline: string
  slogan: string            // short line shown in the contact strip, e.g. "Trusted · Reliable · Premium"
  phone: string
  email: string             // empty hides it
  address: string
  logoUrl: string           // empty shows the built-in shield mark
  whatsapp: string
  about: string
  heroHeading: string
  heroSubheading: string
}

export type ProductSpec = {
  label: string
  value: string | number
}

export type RentalUnit = "DAY" | "WEEK" | "MONTH"

export type Rental = {
  rate: number
  currency: string
  unit: RentalUnit
  notes: string | null      // e.g. "With driver. GH₵2,000 refundable deposit."
}

// Cars are products in the "cars" category; their details live in specs
export type Product = {
  id: string
  slug: string
  name: string
  category: string
  categorySlug: string
  price: number | null      // null = price on request
  currency: string          // e.g. "USD", "GHS"
  forSale: boolean          // false = rent only
  rental: Rental | null     // set = also for rent
  images: string[]
  specs: ProductSpec[]
  features: string[]
  description: string
  available: boolean
  leadTime: string | null   // set for items imported to order, e.g. "4–6 weeks"
}
