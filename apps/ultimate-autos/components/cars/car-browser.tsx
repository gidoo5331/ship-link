"use client"

import { useMemo, useState } from "react"
import { Search, SlidersHorizontal, X } from "lucide-react"
import type { Product } from "@/types"
import { USD_TO_GHS } from "@/lib/currency"
import { spec } from "@/lib/specs"
import CarCard from "./car-card"

type Sort = "newest" | "price-asc" | "price-desc"

const specOf = (car: Product, label: string) => spec(car, label) ?? ""

// comparable price in cedis; cars without a price sort last
function cedis(car: Product, mode: "sale" | "rent"): number {
  const amount = mode === "rent" ? car.rental?.rate : car.price
  const currency = mode === "rent" ? car.rental?.currency : car.currency
  if (amount == null) return Number.POSITIVE_INFINITY
  return currency === "USD" ? amount * USD_TO_GHS : amount
}

const selectCls =
  "h-10 rounded-lg border border-border bg-white px-3 text-sm text-foreground focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/30"

// Search, filter and sort a list of cars in the browser
export default function CarBrowser({ cars, mode }: { cars: Product[]; mode: "sale" | "rent" }) {
  const [query, setQuery] = useState("")
  const [make, setMake] = useState("")
  const [transmission, setTransmission] = useState("")
  const [sort, setSort] = useState<Sort>("newest")

  const makes = useMemo(() => [...new Set(cars.map((c) => specOf(c, "Make")).filter(Boolean))].sort(), [cars])
  const transmissions = useMemo(
    () => [...new Set(cars.map((c) => specOf(c, "Transmission")).filter(Boolean))].sort(),
    [cars]
  )

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = cars.filter(
      (c) =>
        (!q || c.name.toLowerCase().includes(q)) &&
        (!make || specOf(c, "Make") === make) &&
        (!transmission || specOf(c, "Transmission") === transmission)
    )
    if (sort === "newest") return list
    const dir = sort === "price-asc" ? 1 : -1
    return [...list].sort((a, b) => {
      const pa = cedis(a, mode)
      const pb = cedis(b, mode)
      if (pa === pb) return 0
      if (pa === Number.POSITIVE_INFINITY) return 1
      if (pb === Number.POSITIVE_INFINITY) return -1
      return (pa - pb) * dir
    })
  }, [cars, query, make, transmission, sort, mode])

  const filtered = query || make || transmission
  const clear = () => {
    setQuery("")
    setMake("")
    setTransmission("")
  }

  return (
    <>
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-navy/10 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <span className="sr-only">Search cars</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, e.g. Camry"
            className="h-10 w-full rounded-lg border border-border bg-white pl-9 pr-3 text-sm focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/30"
          />
        </label>
        <div className="grid grid-cols-3 gap-2 sm:flex">
          {makes.length > 1 && (
            <select aria-label="Make" value={make} onChange={(e) => setMake(e.target.value)} className={selectCls}>
              <option value="">All makes</option>
              {makes.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          )}
          {transmissions.length > 1 && (
            <select
              aria-label="Transmission"
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className={selectCls}
            >
              <option value="">Any gearbox</option>
              {transmissions.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          )}
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={selectCls}>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm text-muted-foreground">
        <p className="flex items-center gap-1.5">
          <SlidersHorizontal className="h-4 w-4" />
          Showing {shown.length} of {cars.length}
        </p>
        {filtered && (
          <button onClick={clear} className="flex items-center gap-1 font-medium text-royal hover:underline">
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-base font-medium text-foreground">No cars match your search.</p>
          <button onClick={clear} className="mt-2 text-sm font-medium text-royal hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((car) => (
            <CarCard key={car.id} car={car} mode={mode} />
          ))}
        </div>
      )}
    </>
  )
}
