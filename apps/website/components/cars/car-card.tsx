import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Product } from "@/types"
import { Fuel, Gauge, ArrowRight, Camera } from "lucide-react"
import { priceLines } from "@/lib/currency"
import { spec } from "@/lib/content"

type Props = {
  car: Product
}

export default function CarCard({ car }: Props) {
  const price = priceLines(car)
  const badge = car.leadTime !== null ? "Imported to order" : spec(car, "Condition")
  const mileage = spec(car, "Mileage")
  const engine = spec(car, "Engine") ?? spec(car, "Engine Size")
  const transmission = spec(car, "Transmission")

  return (
    <Card className="overflow-hidden py-0 transition-shadow hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        {car.images[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={car.images[0]}
            alt={car.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M8 7h8M5 11h14M5 11l1-4h12l1 4M5 11v5h14v-5M9 16v2m6-2v2"
              />
            </svg>
          </div>
        )}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {badge ? (
            <span className="whitespace-nowrap rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-sm">
              {badge}
            </span>
          ) : (
            <span />
          )}
          {car.images.length > 1 && (
            <span className="flex items-center gap-1 whitespace-nowrap rounded-full bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
              <Camera className="h-3.5 w-3.5" aria-hidden />
              {car.images.length}
              <span className="sr-only">photos</span>
            </span>
          )}
        </div>
      </div>

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-foreground">{car.name}</h3>
          <div className="shrink-0 text-right">
            <p className="text-lg font-bold text-primary">{price.main}</p>
            {price.sub && <p className="text-xs text-muted-foreground">{price.sub}</p>}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          {mileage && (
            <span className="flex items-center gap-1">
              <Gauge className="h-3.5 w-3.5" />
              {mileage}
            </span>
          )}
          {engine && (
            <span className="flex items-center gap-1">
              <Fuel className="h-3.5 w-3.5" />
              {engine}
            </span>
          )}
          {transmission && <span>{transmission}</span>}
        </div>

        <Button asChild variant="outline" size="sm" className="mt-4 w-full">
          <Link href={`/cars/${car.slug}`}>
            View Details
            <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
