import Link from "next/link"
import { ArrowRight, BadgeDollarSign, KeyRound, Ship, Tag } from "lucide-react"

// Layout and wording from the "Ultimate Autos website" design canvas (Home artboard).
// Each description opens with the flyer's line for that service.
export const services = [
  {
    icon: BadgeDollarSign,
    title: "Buy",
    description: "Purchase your dream car with ease from our hand-picked selection.",
    cta: "Browse cars",
    href: "/cars",
  },
  {
    icon: Tag,
    title: "Sell",
    description: "Get the best value for your car, with a quick and fair offer.",
    cta: "Get an offer",
    href: "/sell",
  },
  {
    icon: KeyRound,
    title: "Rent",
    description: "Flexible short and long term rentals for work, travel or events.",
    cta: "Book a rental",
    href: "/rent",
  },
  {
    icon: Ship,
    title: "Import",
    description: "Import cars from abroad, hassle-free, with us handling the details.",
    cta: "Start an import",
    href: "/import",
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-royal">
          <span className="h-[3px] w-7 rounded-full bg-gold" aria-hidden="true" />
          Our services
        </p>
        <h2 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
          Everything car-related, under one roof.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, cta, href }) => (
            <Link
              key={title}
              href={href}
              className="group flex flex-col rounded-2xl border border-[#d8e0ee] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-xl hover:shadow-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#e9effa] text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                <Icon className="h-[26px] w-[26px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold text-navy">{title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-6 text-slate-600">{description}</p>
              <span className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-royal">
                {cta}
                <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
