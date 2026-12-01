import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getCars, getCompany, getProducts, spec } from "@/lib/content"
import { priceLines } from "@/lib/currency"
import { ArrowRight, BadgeCheck, FileSignature, MapPin, MessageCircle } from "lucide-react"

// Same wording as the trust section further down the page
const trustPoints = [
  { icon: BadgeCheck, label: "Verified Agent Network" },
  { icon: FileSignature, label: "Physical Contracts" },
  { icon: MapPin, label: "Nationwide Coverage" },
]

export default async function Hero() {
  const [company, cars, products] = await Promise.all([getCompany(), getCars(), getProducts()])
  const inStock = cars.filter((c) => c.available)
  // newest car with a photo leads the hero; none → text-only layout
  const featured = inStock.find((c) => c.images[0])
  const productCount = products.filter((p) => p.available).length

  // "Find Your Perfect Car — Delivered Across Ghana": second half in the accent colour
  const [lead, accent] = company.heroHeading.split(/\s+—\s+/, 2)

  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,oklch(0.38_0.14_254/0.45)_0%,transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 ${
          featured ? "lg:grid-cols-[1.1fr_1fr]" : ""
        }`}
      >
        <div className={featured ? "" : "mx-auto max-w-3xl text-center"}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Trusted by customers across Ghana
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {lead}
            {accent && (
              <>
                {" "}
                <span className="text-sky-300">{accent}</span>
              </>
            )}
          </h1>

          {company.heroSubheading && (
            <p className={`mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 ${featured ? "" : "mx-auto"}`}>
              {company.heroSubheading}
            </p>
          )}

          <div
            className={`mt-9 flex flex-col gap-3 sm:flex-row ${featured ? "" : "items-center justify-center"}`}
          >
            <Button asChild size="lg" className="h-11 bg-white px-5 text-slate-950 hover:bg-slate-200">
              <Link href="/cars">
                Browse Cars
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-white/20 bg-white/5 px-5 text-white hover:bg-white/10 hover:text-white"
            >
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-1 h-4 w-4 text-emerald-400" />
                WhatsApp Us
              </a>
            </Button>
          </div>

          <ul
            className={`mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300 ${featured ? "" : "justify-center"}`}
          >
            {trustPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-sky-300" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {featured && <FeaturedCar car={featured} carCount={inStock.length} productCount={productCount} />}
      </div>
    </section>
  )
}

function FeaturedCar({
  car,
  carCount,
  productCount,
}: {
  car: Awaited<ReturnType<typeof getCars>>[number]
  carCount: number
  productCount: number
}) {
  const price = priceLines(car)
  const details = [spec(car, "Mileage"), spec(car, "Transmission"), spec(car, "Condition")].filter(Boolean)

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-sky-400/10 blur-2xl"
      />
      <Link
        href={`/cars/${car.slug}`}
        className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote upload, any size */}
          <img
            src={car.images[0]}
            alt={car.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900">
            {car.leadTime !== null ? "Imported to order" : "Available now"}
          </span>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <p className="text-lg font-semibold leading-snug text-white sm:truncate">{car.name}</p>
              {details.length > 0 && (
                <p className="mt-0.5 text-sm text-slate-300 sm:truncate">{details.join(" · ")}</p>
              )}
            </div>
            <div className="shrink-0 sm:text-right">
              <p className="text-lg font-bold text-white">{price.main}</p>
              {price.sub && <p className="text-xs text-slate-300">{price.sub}</p>}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3 text-sm text-slate-300">
          <span className="min-w-0">
            {carCount} {carCount === 1 ? "car" : "cars"}
            {productCount > 0 && ` · ${productCount} other ${productCount === 1 ? "product" : "products"}`} in stock
          </span>
          <span className="flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-white">
            View details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </div>
  )
}
