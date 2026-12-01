import Link from "next/link"
import { ArrowRight } from "lucide-react"
import SectionHeading from "@/components/layout/section-heading"
import CarCard from "./car-card"
import type { Product } from "@/types"

// A titled row of up to three cars with a "View all" link; nothing when empty.
// On phones it scrolls sideways (swipe) instead of stacking three tall cards.
export default function CarRow({
  eyebrow,
  title,
  subtitle,
  cars,
  href,
  mode,
  className = "bg-white",
}: {
  eyebrow: string
  title: string
  subtitle?: string
  cars: Product[]
  href: string
  mode: "sale" | "rent"
  className?: string
}) {
  const shown = cars.filter((c) => c.available).slice(0, 3)
  if (shown.length === 0) return null

  return (
    <section className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow={eyebrow} title={title} intro={subtitle} />
          <Link
            href={href}
            className="group hidden shrink-0 items-center gap-1.5 rounded-lg border-[1.5px] border-navy px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white sm:inline-flex"
          >
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* scroll-px-4: snapping honours the side padding (else cards snap flush to the screen edge);
            the 1px ::after keeps a right-hand gap after the last card on iOS Safari */}
        <div className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] after:w-px after:shrink-0 after:content-[''] sm:mx-0 sm:scroll-px-0 sm:after:hidden sm:mt-10 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {shown.map((car) => (
            <div key={car.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <CarCard car={car} mode={mode} />
            </div>
          ))}
        </div>

        <Link
          href={href}
          className="mt-6 flex h-11 items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-navy text-sm font-semibold text-navy sm:hidden"
        >
          View all {mode === "rent" ? "rentals" : "cars"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
