import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getCompany } from "@/lib/content"
import { ArrowRight, Check, MessageCircle } from "lucide-react"

// Layout and wording from the "Ultimate Autos website" design canvas (Home artboard);
// the car is the one from the company's flyer.
export default async function Hero() {
  const company = await getCompany()
  const ticks = company.slogan.split(/\s*[•·]\s*/).filter(Boolean) // Trusted · Reliable · Premium

  return (
    <section className="relative overflow-hidden bg-[#f4f7fc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_90px,oklch(0.47_0.2_263/0.04)_90px,oklch(0.47_0.2_263/0.04)_91px)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-3.5 py-2 text-sm font-medium text-navy shadow-sm">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
            Now open for business · East Legon, Accra
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-navy sm:text-5xl lg:text-[3.6rem]">
            {company.heroHeading}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">{company.heroSubheading}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-navy px-6 text-base hover:bg-navy/90">
              <Link href="/cars">
                Browse cars for sale
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" className="h-12 bg-[#1b7f3e] px-6 text-base text-white hover:bg-[#176b34]">
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {ticks.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-navy">
              {ticks.map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-[18px] w-[18px] text-gold" strokeWidth={2.6} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative">
          {/* soft floor shadow under the car */}
          <div
            aria-hidden="true"
            className="absolute inset-x-[8%] -bottom-2 h-8 rounded-[50%] bg-navy/30 blur-xl"
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- cut-out PNG of the flyer's car */}
          <img
            src="/images/hero/hero-car.png"
            alt="Blue saloon car"
            width={717}
            height={286}
            className="relative block h-auto w-full drop-shadow-[0_30px_30px_rgba(10,36,99,0.18)]"
          />
        </div>
      </div>
    </section>
  )
}
