import type { Product } from "@/types"

export const USD_TO_GHS = 11.45

function format(amount: number, currency: string): string {
  return amount.toLocaleString(currency === "GHS" ? "en-GH" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  })
}

// Headline price, plus the original USD under a GHS estimate for USD prices
export function priceLines(product: Pick<Product, "price" | "currency">): { main: string; sub?: string } {
  const { price, currency } = product
  if (price === null) return { main: "Price on request" }
  if (currency === "USD") return { main: format(price * USD_TO_GHS, "GHS"), sub: format(price, "USD") }
  return { main: format(price, currency) }
}

const UNIT_LABEL = { DAY: "day", WEEK: "week", MONTH: "month" } as const

// e.g. "GH₵600 / day"
export function rentalLine(rental: NonNullable<Product["rental"]>): string {
  return `${format(rental.rate, rental.currency)} / ${UNIT_LABEL[rental.unit]}`
}
