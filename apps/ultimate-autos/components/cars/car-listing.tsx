import type { ReactNode } from "react"
import type { Product } from "@/types"
import CarBrowser from "./car-browser"

// Page header + grid of cars, shared by /cars and /rent
export default function CarListing({
  title,
  subtitle,
  cars,
  mode,
  empty,
}: {
  title: string
  subtitle: string
  cars: Product[]
  mode: "sale" | "rent"
  empty: ReactNode
}) {
  const available = cars.filter((c) => c.available)
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="relative overflow-hidden bg-gradient-to-br from-navy to-royal">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_90px,rgb(255_255_255/0.05)_90px,rgb(255_255_255/0.05)_91px)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1>
          <p className="mt-2 text-base text-blue-100">
            {subtitle}
            {available.length > 0 && ` · ${available.length} ${available.length === 1 ? "car" : "cars"} available`}
          </p>
        </div>
      </div>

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
