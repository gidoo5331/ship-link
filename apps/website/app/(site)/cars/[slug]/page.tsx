import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { getCar, getCars, getCompany, spec } from "@/lib/content"
import CarGallery from "@/components/cars/car-gallery"
import InterestForm from "@/components/cars/interest-form"
import { Button } from "@/components/ui/button"
import { ChevronLeft, MessageCircle } from "lucide-react"
import { priceLines } from "@/lib/currency"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return (await getCars()).map((car) => ({ slug: car.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const car = await getCar(slug)
  if (!car) return {}
  const company = await getCompany()
  return {
    title: `${car.name} — ${company.name}`,
    description: car.description,
  }
}

export default async function CarDetailPage({ params }: Props) {
  const { slug } = await params
  const car = await getCar(slug)

  if (!car) notFound()
  const company = await getCompany()

  const carName = car.name
  const price = priceLines(car)
  const badge = !car.available ? "Sold" : car.leadTime !== null ? "Imported to order" : spec(car, "Condition")

  const whatsappMessage = encodeURIComponent(
    `Hi ${company.name}! I'm interested in the ${carName}${car.price === null ? "" : ` (${price.main})`}. Can you tell me more?`
  )

  return (
    <div className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/cars"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Cars
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left — gallery + specs */}
          <div className="space-y-8">
            <CarGallery images={car.images} alt={carName} />

            {car.specs.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Specifications
              </h2>
              <dl className="mt-3 divide-y divide-border rounded-xl border border-border overflow-hidden">
                {car.specs.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between px-4 py-3">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-sm font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            )}

            {car.features.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Features
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {car.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-border bg-slate-50 px-3 py-1 text-xs font-medium text-foreground"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right — price, description, form */}
          <div className="space-y-8">
            <div>
              {badge && (
                <span className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {badge}
                </span>
              )}
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {carName}
              </h1>
              <div className="mt-4">
                <p className="text-4xl font-bold text-primary">{price.main}</p>
                {price.sub && <p className="mt-1 text-sm text-muted-foreground">{price.sub}</p>}
                {car.leadTime && (
                  <p className="mt-2 text-sm text-muted-foreground">Delivery in {car.leadTime}</p>
                )}
              </div>
            </div>

            <p className="text-sm leading-7 text-muted-foreground">{car.description}</p>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
            >
              <a
                href={`https://wa.me/${company.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Ask on WhatsApp
              </a>
            </Button>

            {car.available && (
            <div className="rounded-2xl border border-border p-6">
              <h2 className="text-base font-semibold text-foreground">I&apos;m Interested</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details and we&apos;ll connect you with a local agent.
              </p>
              <div className="mt-5">
                <InterestForm productId={car.id} productName={carName} />
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
