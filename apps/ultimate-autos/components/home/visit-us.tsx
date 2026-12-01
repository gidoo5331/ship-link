import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react"
import SectionHeading from "@/components/layout/section-heading"
import { getCompany } from "@/lib/content"

// "Visit us" from the design canvas: contact details, directions and a map
export default async function VisitUs() {
  const company = await getCompany()
  const query = encodeURIComponent(company.address)
  const rows = [
    { icon: MapPin, label: "Location", value: company.address },
    { icon: Phone, label: "Phone", value: company.phone, href: `tel:${company.phone}` },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us",
      href: `https://wa.me/${company.whatsapp}`,
      external: true,
    },
  ]

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
        <div>
          <SectionHeading eyebrow="Visit us" title="Come and see us in East Legon" />
          <ul className="mt-8 space-y-5">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9effa] text-royal">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-slate-600 hover:text-royal"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-600">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-navy px-5 text-[15px] font-semibold text-white transition-colors hover:bg-navy/90"
          >
            <Navigation className="h-[18px] w-[18px]" aria-hidden="true" />
            Get directions
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl bg-[#e9effa] ring-1 ring-[#d8e0ee]">
          <iframe
            title={`Map: ${company.address}`}
            src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
            className="block h-[320px] w-full border-0 sm:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
