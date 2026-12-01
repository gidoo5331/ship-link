// Website content. Company details are static (data/company.ts); the catalog
// comes from the ShipLink API and is edited in the portal.

import { cache } from "react"
import { companyApiUrl } from "@/lib/api"
import { company } from "@/data/company"
import type { Company, Product, ProductSpec } from "@/types"

// products in this category get the /cars pages; everything else is /products
export const CARS_CATEGORY = "cars"

// portal edits show up on the site within this many seconds
const REVALIDATE_SECONDS = 60

// the API answers in snake_case
function camelize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(camelize)
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase()), camelize(v)])
    )
  }
  return value
}

// null when the API says 404
async function get<T>(path: string): Promise<T | null> {
  const res = await fetch(companyApiUrl(path), { next: { revalidate: REVALIDATE_SECONDS } })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`ShipLink API ${res.status} for ${path}`)
  return camelize(await res.json()) as T
}

type ApiProduct = {
  id: string
  slug: string
  name: string
  description: string | null
  price: number | null
  currency: string
  availability: "AVAILABLE" | "ON_REQUEST" | "SOLD"
  leadTime: string | null
  images: string[]
  specs: ProductSpec[]
  features: string[]
  category: { name: string; slug: string } | null
}

// async so pages don't change if company details ever move back to the API
export async function getCompany(): Promise<Company> {
  return company
}

function toProduct(p: ApiProduct): Product {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    category: p.category?.name ?? "Other",
    categorySlug: p.category?.slug ?? "",
    price: p.price,
    currency: p.currency,
    images: p.images,
    specs: p.specs.filter((s) => s.label?.trim()),
    features: p.features,
    description: p.description ?? "",
    available: p.availability !== "SOLD",
    leadTime: p.availability === "ON_REQUEST" ? p.leadTime ?? "" : null,
  }
}

const isCar = (p: Product) => p.categorySlug === CARS_CATEGORY

// published, unsold, for sale — newest first. Rentals aren't on this site.
const getListed = cache(async (): Promise<Product[]> => {
  const products = await get<ApiProduct[]>("/products?listing=sale")
  return (products ?? []).map(toProduct)
})

export const getCars = cache(async () => (await getListed()).filter(isCar))

export const getProducts = cache(async () => (await getListed()).filter((p) => !isCar(p)))

// sold items aren't listed, but their page still opens
const getBySlug = cache(async (slug: string) => {
  const product = await get<ApiProduct>(`/products/${encodeURIComponent(slug)}`)
  return product ? toProduct(product) : undefined
})

export async function getCar(slug: string): Promise<Product | undefined> {
  const product = await getBySlug(slug)
  return product && isCar(product) ? product : undefined
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  const product = await getBySlug(slug)
  return product && !isCar(product) ? product : undefined
}

// category names that have something on /products, in the portal's order
export const getCategories = cache(async (): Promise<string[]> => {
  const categories = (await get<{ name: string; slug: string }[]>("/categories")) ?? []
  return categories.filter((c) => c.slug !== CARS_CATEGORY).map((c) => c.name)
})

// a spec by label, e.g. spec(car, "Mileage") — labels are free text in the portal
export function spec(product: Product, label: string): string | undefined {
  const found = product.specs.find((s) => s.label.trim().toLowerCase() === label.toLowerCase())
  return found ? String(found.value) : undefined
}
