import Link from "next/link"
import { ArrowLeftRight, ArrowRight, Ship } from "lucide-react"

// TODO(copy): headings and lines below aren't on the flyer — confirm with Ultimate Autos
const cards = [
  {
    icon: ArrowLeftRight,
    title: "Selling your car?",
    body: "Tell us about it and get an offer — we'll get the best value for your car.",
    cta: "Get an offer",
    href: "/sell",
  },
  {
    icon: Ship,
    title: "Want a car from abroad?",
    body: "Tell us the car you want and we'll import it for you, hassle-free.",
    cta: "Request an import",
    href: "/import",
  },
]

export default function SellImportBand() {
  return (
    <section className="bg-white pt-16 sm:pt-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {cards.map(({ icon: Icon, title, body, cta, href }, i) => (
          <Link
            key={href}
            href={href}
            className={`group relative overflow-hidden rounded-3xl p-8 transition-shadow hover:shadow-2xl hover:shadow-navy/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal sm:p-10 ${
              i === 0 ? "bg-navy text-white" : "bg-gradient-to-br from-royal to-sky-600 text-white"
            }`}
          >
            <Icon
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 h-44 w-44 text-white/[0.07] transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1.25}
            />
            <div className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Icon className="h-6 w-6" />
              </span>
              <h2 className="mt-6 text-2xl font-extrabold sm:text-3xl">{title}</h2>
              <p className="mt-2 max-w-sm text-blue-100">{body}</p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-navy">
                {cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
