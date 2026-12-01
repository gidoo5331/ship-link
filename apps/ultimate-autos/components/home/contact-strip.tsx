import { getCompany } from "@/lib/content"
import { MapPin, Phone } from "lucide-react"

// The flyer's blue contact bar: phone · location · slogan
export default async function ContactStrip() {
  const company = await getCompany()
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-navy to-royal text-white shadow-xl shadow-navy/20 md:grid-cols-3">
          <a
            href={`tel:${company.phone}`}
            className="flex flex-col items-center gap-2 px-6 py-8 text-center transition-colors hover:bg-white/5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy">
              <Phone className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">Phone</span>
            <span className="text-xl font-bold">{company.phone}</span>
          </a>
          <div className="flex flex-col items-center gap-2 border-white/15 px-6 py-8 text-center max-md:border-t md:border-x">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy">
              <MapPin className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">Location</span>
            <span className="text-sm font-semibold leading-6">{company.address}</span>
          </div>
          <div className="flex items-center justify-center px-6 py-8 text-center max-md:border-t max-md:border-white/15">
            <p className="font-heading text-lg font-bold uppercase tracking-wider text-sky-300">{company.slogan}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
