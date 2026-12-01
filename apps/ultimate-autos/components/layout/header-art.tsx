import type { LucideIcon } from "lucide-react"
import type { Product } from "@/types"
import { cn } from "@/lib/utils"

// Right-hand visuals for PageHeader (desktop only; the header hides them on phones).

// Soft royal disc + rings behind the art
function Backdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-royal/15 via-royal/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-royal/10"
      />
    </>
  )
}

// A small white card floating over the art
export function Chip({
  icon: Icon,
  label,
  value,
  className,
}: {
  icon: LucideIcon
  label: string
  value: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "absolute z-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-navy/10 ring-1 ring-navy/5",
        className
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9effa] text-royal">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-xs text-muted-foreground">{label}</span>
        <span className="block font-heading text-[15px] font-bold text-navy">{value}</span>
      </span>
    </div>
  )
}

// The flyer's blue car on a soft disc, with up to two floating chips
export function CarArt({ chips = [] }: { chips?: { icon: LucideIcon; label: string; value: string }[] }) {
  return (
    <div className="relative h-full">
      <Backdrop />
      <div aria-hidden="true" className="absolute inset-x-[10%] bottom-[16%] h-8 rounded-[50%] bg-navy/25 blur-xl" />
      {/* eslint-disable-next-line @next/next/no-img-element -- cut-out PNG of the flyer's car */}
      <img
        src="/images/hero/hero-car.png"
        alt=""
        width={717}
        height={286}
        className="absolute inset-x-0 bottom-[17%] mx-auto w-[84%] drop-shadow-[0_24px_24px_rgba(10,36,99,0.18)]"
      />
      {chips[0] && <Chip {...chips[0]} className="left-0 top-2" />}
      {chips[1] && <Chip {...chips[1]} className="bottom-0 right-2" />}
    </div>
  )
}

// Three real listing photos, fanned like cards, with an optional chip
export function PhotoStack({
  cars,
  chip,
}: {
  cars: Product[]
  chip?: { icon: LucideIcon; label: string; value: string }
}) {
  const photos = cars.filter((c) => c.images[0]).slice(0, 3)
  if (photos.length === 0) return <CarArt chips={chip ? [chip] : []} />

  // back to front; the newest car goes in front, centre
  const left = "left-[2%] top-[14%] -rotate-6"
  const right = "right-[2%] top-[14%] rotate-6"
  const centre = "left-1/2 top-[2%] -translate-x-1/2"
  const cards =
    photos.length === 3
      ? [{ car: photos[1], at: left }, { car: photos[2], at: right }, { car: photos[0], at: centre }]
      : photos.length === 2
        ? [{ car: photos[1], at: right }, { car: photos[0], at: left }]
        : [{ car: photos[0], at: centre }]

  return (
    <div className="relative h-full">
      <Backdrop />
      {cards.map(({ car, at }) => (
        <figure
          key={car.id}
          className={cn(
            "absolute w-[58%] overflow-hidden rounded-2xl bg-white p-1.5 shadow-2xl shadow-navy/20 ring-1 ring-navy/5",
            at
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={car.images[0]} alt="" className="aspect-[16/10] w-full rounded-xl object-cover" />
          <figcaption className="truncate px-2 pb-1 pt-2 text-xs font-semibold text-navy">{car.name}</figcaption>
        </figure>
      ))}
      {chip && <Chip {...chip} className="bottom-0 left-1/2 -translate-x-1/2" />}
    </div>
  )
}
