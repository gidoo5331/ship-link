import type { ReactNode } from "react"
import type { Product } from "@/types"
import CarBrowser from "./car-browser"
import PageHeader from "@/components/layout/page-header"

// Page header + grid of cars, shared by /cars and /rent
export default function CarListing({
  eyebrow,
  crumb,
  title,
  subtitle,
  cars,
  mode,
  empty,
}: {
  eyebrow: string
  crumb: string
  title: string
  subtitle: string
  cars: Product[]
  mode: "sale" | "rent"
  empty: ReactNode
}) {
  const available = cars.filter((c) => c.available)
  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader eyebrow={eyebrow} title={title} intro={subtitle} crumb={crumb}>
        {available.length > 0 && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-1.5 text-sm font-medium text-navy shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            {available.length} {available.length === 1 ? "car" : "cars"} available
          </p>
        )}
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {available.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">{empty}</div>
        ) : (
          <CarBrowser cars={available} mode={mode} />
        )}
      </div>
    </div>
  )
}
