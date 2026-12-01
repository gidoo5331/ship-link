import Link from "next/link"
import { ArrowRight, BadgeDollarSign, KeyRound, Ship, Tag } from "lucide-react"
import SectionHeading from "@/components/layout/section-heading"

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
        <SectionHeading eyebrow="Our services" title="Everything car-related, under one roof." />

        <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description, cta, href }) => (
            <Link
              key={title}
              href={href}
              className="group grid grid-cols-[auto_1fr] gap-x-4 rounded-2xl border border-[#d8e0ee] bg-white p-5 transition-all sm:flex sm:flex-col sm:p-7 duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-xl hover:shadow-navy/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
            >
              <span className="row-span-3 flex h-12 w-12 items-center justify-center rounded-xl sm:h-13 sm:w-13 bg-[#e9effa] text-royal transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                <Icon className="h-[26px] w-[26px]" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold text-navy sm:mt-5 sm:text-2xl">{title}</h3>
              <p className="mt-1 flex-1 text-sm leading-6 text-slate-600 sm:mt-2 sm:text-[15px]">{description}</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-royal sm:mt-5 sm:min-h-11 sm:text-[15px]">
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
