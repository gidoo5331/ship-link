import type { Product } from "@/types"

// A spec by label, e.g. spec(car, "Mileage"). Kept out of lib/content.ts so
// browser components can use it without pulling in Keystatic's file reader.
export function spec(product: Product, label: string): string | undefined {
  const found = product.specs.find((s) => s.label.trim().toLowerCase() === label.toLowerCase())
  return found ? String(found.value) : undefined
}
