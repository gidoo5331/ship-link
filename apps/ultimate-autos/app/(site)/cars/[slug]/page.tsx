import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { getCar, getCars, getCompany, getRentals, spec } from "@/lib/content"
import CarGallery from "@/components/cars/car-gallery"
import InterestForm from "@/components/cars/interest-form-wrapper"
import CarRow from "@/components/cars/car-row"
import { Button } from "@/components/ui/button"
import { CalendarDays, Check, ChevronRight, Fuel, Gauge, MessageCircle, Phone, Settings2, Zap } from "lucide-react"
import { priceLines, rentalLine } from "@/lib/currency"

type Props = {
  params: Promise<{ slug: string }>
}

// shown as tiles at the top of the specs; the rest go in the table
const KEY_SPECS = [
  { label: "Year", icon: CalendarDays },
  { label: "Mileage", icon: Gauge },
  { label: "Transmission", icon: Settings2 },
  { label: "Fuel", icon: Fuel },
  { label: "Engine", icon: Zap },
]

export async function generateStaticParams() {
  const [cars, rentals] = await Promise.all([getCars(), getRentals()])
  return [...new Set([...cars, ...rentals].map((car) => car.slug))].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const car = await getCar(slug)
  if (!car) return {}
  const company = await getCompany()
  return {
    title: `${car.name} — ${company.name}`,
    description: car.description,
    openGraph: car.images[0] ? { images: [car.images[0]] } : undefined,
  }
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params
  const car = await getCar(slug)
  if (!car) notFound()

  const [company, cars, rentals] = await Promise.all([getCompany(), getCars(), getRentals()])
  const price = priceLines(car)
  const rental = car.rental
  const listHref = car.forSale ? "/cars" : "/rent"
  const badge = !car.available
    ? "Sold"
    : !car.forSale
      ? "For rent"
      : car.leadTime !== null
        ? "Imported to order"
        : spec(car, "Condition")

  const keySpecs = KEY_SPECS.map((k) => ({ ...k, value: spec(car, k.label) })).filter((k) => k.value)
  const otherSpecs = car.specs.filter((s) => !KEY_SPECS.some((k) => k.label.toLowerCase() === s.label.toLowerCase()))
  const similar = (car.forSale ? cars : rentals).filter((c) => c.id !== car.id)

  const whatsappHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    car.forSale
      ? `Hi ${company.name}! I'm interested in the ${car.name}${car.price === null ? "" : ` (${price.main})`}. Can you tell me more?`
      : `Hi ${company.name}! I'd like to rent the ${car.name}. Is it available?`
  )}`

  return (
    <>
      <div className="bg-white pb-12 pt-6 sm:pt-8 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-navy">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={listHref} className="hover:text-navy">{car.forSale ? "Buy" : "Rent"}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate text-foreground">{car.name}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
            {/* Left — gallery, specs, description */}
            <div className="min-w-0 space-y-10">
              <CarGallery images={car.images} alt={car.name} />

              {/* Phones: name and price straight after the photos (desktop has them in the side panel) */}
              <div className="-mt-4 lg:hidden">
                {badge && (
                  <span className="inline-flex rounded-full bg-[#e9effa] px-3 py-1 text-xs font-semibold text-royal">{badge}</span>
                )}
                <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-navy">{car.name}</h1>
                {car.forSale && (
                  <p className="mt-2 text-2xl font-bold text-royal">
                    {price.main}
                    {price.sub && <span className="ml-2 text-sm font-medium text-muted-foreground">{price.sub}</span>}
                  </p>
                )}
                {car.leadTime && <p className="mt-1 text-sm text-muted-foreground">Delivery in {car.leadTime}</p>}
                {rental && (
                  <p className={car.forSale ? "mt-1 text-sm font-semibold text-navy" : "mt-2 text-2xl font-bold text-royal"}>
                    {car.forSale && "Also for rent: "}
                    {rentalLine(rental)}
                  </p>
                )}
                <a href="#enquire" className="mt-4 flex h-11 items-center justify-center rounded-lg bg-navy text-[15px] font-semibold text-white">
                  {car.available ? "I'm interested" : "Ask about similar cars"}
                </a>
              </div>

              {keySpecs.length > 0 && (
                <section>
                  <h2 className="text-lg font-bold text-navy">Key details</h2>
                  <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-5">
                    {keySpecs.map(({ label, value, icon: Icon }) => (
                      <div key={label} className="min-w-0 rounded-xl bg-slate-50 p-3 ring-1 ring-navy/5 sm:p-4">
                        <Icon className="h-5 w-5 text-royal" aria-hidden />
                        <dt className="mt-2 text-xs text-muted-foreground">{label}</dt>
                        <dd className="mt-0.5 truncate text-sm font-semibold text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {car.description && (
                <section>
                  <h2 className="text-lg font-bold text-navy">About this car</h2>
                  <p className="mt-3 whitespace-pre-line text-[15px] leading-7 text-slate-600">{car.description}</p>
                </section>
              )}

              {car.features.length > 0 && (
                <section>
                  <h2 className="text-lg font-bold text-navy">Features</h2>
                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {car.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-royal/10">
                          <Check className="h-3 w-3 text-royal" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {otherSpecs.length > 0 && (
                <section>
                  <h2 className="text-lg font-bold text-navy">Specifications</h2>
                  <dl className="mt-4 grid grid-cols-1 overflow-hidden rounded-xl ring-1 ring-border sm:grid-cols-2">
                    {otherSpecs.map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:odd:border-r"
                      >
                        <dt className="text-sm text-muted-foreground">{label}</dt>
                        <dd className="text-right text-sm font-medium text-foreground">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </div>

            {/* Right — price and form, stays in view on desktop */}
            <div id="enquire" className="scroll-mt-20 lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-2xl shadow-xl shadow-navy/10 ring-1 ring-navy/10">
                <div className="hidden bg-gradient-to-br from-navy to-royal p-6 text-white lg:block">
                  {badge && (
                    <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{badge}</span>
                  )}
                  <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{car.name}</h1>

                  {car.forSale && (
                    <div className="mt-4">
                      <p className="text-3xl font-bold">{price.main}</p>
                      {price.sub && <p className="mt-0.5 text-sm text-blue-100">{price.sub}</p>}
                      {car.leadTime && <p className="mt-1 text-sm text-blue-100">Delivery in {car.leadTime}</p>}
                    </div>
                  )}
                  {rental && (
                    <div className={car.forSale ? "mt-4 rounded-xl bg-white/10 px-4 py-3" : "mt-4"}>
                      {car.forSale && (
                        <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">Also for rent</p>
                      )}
                      <p className={car.forSale ? "text-lg font-bold" : "text-3xl font-bold"}>{rentalLine(rental)}</p>
                      {rental.notes && <p className="mt-0.5 text-sm text-blue-100">{rental.notes}</p>}
                    </div>
                  )}
                </div>

                <div className="bg-white p-6">
                  {car.available ? (
                    <>
                      <h2 className="font-sans text-base font-semibold text-foreground">I&apos;m interested</h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Leave your details and we&apos;ll get back to you within 24 hours.
                      </p>
                      <div className="mt-5">
                        <InterestForm
                          productId={car.id}
                          productName={car.name}
                          canBuy={car.forSale}
                          canRent={rental !== null}
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      This car has been sold. Browse similar cars below or ask us to import one for you.
                    </p>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-2 border-t border-border pt-5">
                    <Button asChild variant="outline" size="lg" className="h-10 border-navy/20 text-navy">
                      <a href={`tel:${company.phone}`}>
                        <Phone />
                        Call
                      </a>
                    </Button>
                    <Button asChild size="lg" className="h-10 bg-green-600 text-white hover:bg-green-700">
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                        <MessageCircle />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CarRow
        eyebrow="You might also like"
        title={car.forSale ? "More cars for sale" : "More cars for rent"}
        cars={similar}
        href={listHref}
        mode={car.forSale ? "sale" : "rent"}
        className="border-t border-border bg-slate-50"
      />

      {/* Mobile: quick contact bar */}
      <div id="car-bar" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs text-muted-foreground">{car.name}</p>
            <p className="truncate text-base font-bold text-navy">
              {car.forSale ? price.main : rental ? rentalLine(rental) : ""}
            </p>
          </div>
          <Button asChild size="lg" variant="outline" className="h-11 border-navy/20 px-4 text-navy">
            <a href={`tel:${company.phone}`} aria-label="Call">
              <Phone />
            </a>
          </Button>
          <Button asChild size="lg" className="h-11 bg-green-600 px-4 text-white hover:bg-green-700">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </>
  )
}
