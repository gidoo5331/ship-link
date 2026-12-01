import Link from "next/link"
import type { Product } from "@/types"
import { ArrowRight, Camera, CarFront, Fuel, Gauge, Settings2 } from "lucide-react"
import { priceLines, rentalLine } from "@/lib/currency"
import { spec } from "@/lib/specs"
import { cn } from "@/lib/utils"

type Props = {
  car: Product
  mode?: "sale" | "rent" // which price leads: the sale price or the rental rate
}

// The whole card is one link; specs sit in a single row of chips
export default function CarCard({ car, mode = "sale" }: Props) {
  const rent = mode === "rent" && car.rental
  const price = rent ? { main: rentalLine(car.rental!), sub: car.rental!.notes ?? undefined } : priceLines(car)
  const badge = rent ? "For rent" : car.leadTime !== null ? "Imported to order" : spec(car, "Condition")
  const chips = [
    { icon: Gauge, value: spec(car, "Mileage") },
    { icon: Settings2, value: spec(car, "Transmission") },
    { icon: Fuel, value: spec(car, "Fuel") },
  ].filter((c) => c.value)

  return (
    <Link
      href={`/cars/${car.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {car.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={car.images[0]}
            alt={car.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-300">
            <CarFront className="h-14 w-14" strokeWidth={1.25} />
          </div>
        )}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {badge ? (
            <span
              className={cn(
                "whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm",
                rent ? "bg-royal text-white" : car.leadTime !== null ? "bg-amber-400 text-amber-950" : "bg-white/95 text-navy"
              )}
            >
              {badge}
            </span>
          ) : (
            <span />
          )}
          {car.images.length > 1 && (
            <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Camera className="h-3.5 w-3.5" aria-hidden />
              {car.images.length}
              <span className="sr-only">photos</span>
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="truncate font-sans text-base font-semibold text-foreground" title={car.name}>
          {car.name}
        </h3>

        {chips.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {chips.map(({ icon: Icon, value }) => (
              <li
                key={value}
                className="flex items-center gap-1 whitespace-nowrap rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600"
              >
                <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden />
                {value}
              </li>
            ))}
          </ul>
        )}

        {/* pushes the price to the bottom so cards in a row line up */}
        <div className="min-h-4 flex-1" />

        <div className="flex items-end justify-between gap-3 border-t border-border pt-4">
          <div className="min-w-0">
            <p className="text-xl font-bold leading-tight text-navy">{price.main}</p>
            {price.sub && <p className="mt-0.5 truncate text-xs text-muted-foreground">{price.sub}</p>}
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy/5 text-navy transition-colors group-hover:bg-royal group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
            <span className="sr-only">View details</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
