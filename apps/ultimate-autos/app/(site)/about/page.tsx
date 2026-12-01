import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, MapPin, ShieldCheck } from "lucide-react"
import { CarArt } from "@/components/layout/header-art"
import { getCompany } from "@/lib/content"
import PageHeader from "@/components/layout/page-header"
import Services from "@/components/home/services"
import VisitUs from "@/components/home/visit-us"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `About Us — ${company.name}`,
    description: company.about,
  }
}

export default async function AboutPage() {
  const company = await getCompany()
  const ticks = company.slogan.split(/\s*[•·]\s*/).filter(Boolean)
  return (
    <div className="bg-white">
      <PageHeader
        eyebrow="About us"
        title={`About ${company.name}`}
        intro={company.about}
        crumb="About"
        aside={
          <CarArt
            chips={[
              { icon: ShieldCheck, label: company.name, value: ticks.join(" · ") },
              { icon: MapPin, label: "Find us", value: "East Legon, Accra" },
            ]}
          />
        }
      >
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-navy">
          {ticks.map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check className="h-[18px] w-[18px] text-gold" strokeWidth={2.6} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </PageHeader>

      <Services />

      <div className="bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Ready to find your car?</h2>
            <p className="mt-2 text-blue-100">{company.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/cars"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-5 text-[15px] font-semibold text-navy hover:bg-blue-50"
            >
              Browse cars
              <ArrowRight className="h-[18px] w-[18px]" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-lg border-[1.5px] border-white/70 px-5 text-[15px] font-semibold text-white hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>

      <VisitUs />
    </div>
  )
}
