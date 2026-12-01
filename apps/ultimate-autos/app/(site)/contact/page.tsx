import type { Metadata } from "next"
import { Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react"
import { getCompany } from "@/lib/content"
import PageHeader from "@/components/layout/page-header"
import { CarArt } from "@/components/layout/header-art"
import ContactFormWrapper from "@/components/contact/contact-form-wrapper"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Contact Us — ${company.name}`,
    description: `Call, WhatsApp or message ${company.name} in East Legon, Accra.`,
  }
}

export default async function ContactPage() {
  const company = await getCompany()
  const query = encodeURIComponent(company.address)
  const details = [
    { icon: Phone, label: "Phone", value: company.phone, href: `tel:${company.phone}` },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with us — fastest reply",
      href: `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi ${company.name}, I have a question.`)}`,
      external: true,
    },
    ...(company.email ? [{ icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` }] : []),
    {
      icon: MapPin,
      label: "Visit us",
      value: company.address,
      href: `https://www.google.com/maps/search/?api=1&query=${query}`,
      external: true,
    },
  ]

  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        intro="Buying, selling, renting or importing: call, WhatsApp or send us a message."
        crumb="Contact"
        aside={
          <CarArt
            chips={[
              { icon: Phone, label: "Call us", value: company.phone },
              { icon: MapPin, label: "Visit us", value: "East Legon, Accra" },
            ]}
          />
        }
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-8">
        <div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {details.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-[#d8e0ee] p-4 transition-colors hover:border-royal/40 hover:bg-[#f4f7fc]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9effa] text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{label}</span>
                    <span className="block text-sm text-slate-600">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 overflow-hidden rounded-2xl ring-1 ring-[#d8e0ee]">
            <iframe
              title={`Map: ${company.address}`}
              src={`https://maps.google.com/maps?q=${query}&z=15&output=embed`}
              className="block h-[260px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:underline"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get directions
          </a>
        </div>

        <div className="self-start rounded-2xl border border-[#d8e0ee] bg-white p-5 shadow-xl shadow-navy/5 sm:p-8">
          <h2 className="text-xl font-bold text-navy">Send a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
          <div className="mt-6">
            <ContactFormWrapper />
          </div>
        </div>
      </div>
    </div>
  )
}
