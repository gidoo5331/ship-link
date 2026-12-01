// Website content, edited in Keystatic (/keystatic) and stored as files in
// content/ and public/images/. Pages only use the functions here, so moving
// to the ShipLink API later means swapping this file (and lib/leads.ts).

import { cache } from "react"
import { createReader } from "@keystatic/core/reader"
import keystaticConfig from "@/keystatic.config"
import type { Company, Product, ProductSpec } from "@/types"
import { spec } from "@/lib/specs"

export { spec }

const reader = createReader(process.cwd(), keystaticConfig)

export const getCompany = cache(async (): Promise<Company> => {
  const c = await reader.singletons.company.read()
  if (!c) throw new Error("Company details are missing — fill them in at /keystatic")
  return {
    name: c.name,
    slogan: c.slogan,
    tagline: c.tagline,
    phone: c.phone,
    email: c.email,
    address: c.address,
    logoUrl: c.logo ?? "",
    whatsapp: c.whatsapp,
    about: c.about,
    heroHeading: c.heroHeading,
    heroSubheading: c.heroSubheading,
  }
})

type CarEntry = Awaited<ReturnType<typeof reader.collections.cars.all>>[number]

function toProduct({ slug, entry: e }: CarEntry): Product {
  const specs: ProductSpec[] = [
    { label: "Make", value: e.make },
    { label: "Model", value: e.model },
    { label: "Year", value: e.year },
    { label: "Mileage", value: e.mileage === null ? "" : `${e.mileage.toLocaleString("en-US")} km` },
    { label: "Engine", value: e.engine },
    { label: "Transmission", value: e.transmission },
    { label: "Fuel", value: e.fuel },
    { label: "Colour", value: e.color },
    { label: "Condition", value: e.condition },
  ].filter((s) => String(s.value).trim() !== "")

  return {
    id: slug,
    slug,
    name: e.title,
    category: "Cars",
    categorySlug: "cars",
    price: e.price,
    currency: e.currency,
    forSale: e.forSale,
    rental:
      e.forRent && e.rentalRate !== null
        ? { rate: e.rentalRate, currency: e.rentalCurrency, unit: e.rentalUnit, notes: e.rentalNotes || null }
        : null,
    images: [...e.images],
    specs,
    features: e.features.filter((f) => f.trim()),
    description: e.description,
    available: e.available,
    leadTime: e.importToOrder.trim() || null,
  }
}

// every car, available first, then newest model year
const getAll = cache(async (): Promise<Product[]> => {
  const entries = await reader.collections.cars.all()
  return entries
    .map(toProduct)
    .sort((a, b) => Number(b.available) - Number(a.available) || Number(spec(b, "Year")) - Number(spec(a, "Year")))
})

// cars for sale
export const getCars = cache(async () => (await getAll()).filter((c) => c.forSale))

// cars for rent (those with "For rent" ticked and a rate set)
export const getRentals = cache(async () => (await getAll()).filter((c) => c.rental !== null))

// sold cars aren't listed, but their page still opens
export async function getCar(slug: string): Promise<Product | undefined> {
  return (await getAll()).find((c) => c.slug === slug)
}
