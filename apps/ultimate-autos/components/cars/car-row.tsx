import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import CarCard from "./car-card"
import type { Product } from "@/types"

// A titled row of up to three cars with a "View all" link; nothing when empty
export default function CarRow({
  title,
  subtitle,
  cars,
  href,
  mode,
  className = "bg-white",
}: {
  title: string
  subtitle: string
  cars: Product[]
  href: string
  mode: "sale" | "rent"
  className?: string
}) {
  const shown = cars.filter((c) => c.available).slice(0, 3)
  if (shown.length === 0) return null

  return (
    <section className={`py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h2>
            <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>
          </div>
          <Button asChild variant="ghost" className="hidden text-royal sm:inline-flex">
            <Link href={href}>
              View all
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((car) => (
            <CarCard key={car.id} car={car} mode={mode} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Button asChild variant="outline" size="lg">
            <Link href={href}>
              View all
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
