import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getCompany } from "@/lib/content"
import Services from "@/components/home/services"
import ContactStrip from "@/components/home/contact-strip"
import { Button } from "@/components/ui/button"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `About Us — ${company.name}`,
    description: company.about,
  }
}

export default async function AboutPage() {
  const company = await getCompany()
  return (
    <div className="bg-white">
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_90px,oklch(0.47_0.2_263/0.05)_90px,oklch(0.47_0.2_263/0.05)_91px)]"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-royal">{company.slogan}</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            About {company.name}
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">{company.about}</p>
        </div>
      </div>

      <Services />

      <div className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Ready to find your car?</h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 bg-navy px-6 hover:bg-navy/90">
              <Link href="/cars">
                Browse Cars
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 border-2 border-navy/20 px-6 text-navy">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>

      <ContactStrip />
    </div>
  )
}
