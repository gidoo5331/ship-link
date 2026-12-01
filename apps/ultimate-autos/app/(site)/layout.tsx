import type { Metadata } from "next"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"
import WhatsAppFab from "@/components/layout/whatsapp-fab"
import { getCompany } from "@/lib/content"

// Used for absolute links in previews (WhatsApp, Facebook…). Set it to the live URL.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  const description = `${company.heroHeading} ${company.tagline}. ${company.address}.`
  return {
    metadataBase: new URL(SITE_URL),
    title: `${company.name} — ${company.tagline}`,
    description,
    openGraph: {
      type: "website",
      siteName: company.name,
      title: company.name,
      description,
      locale: "en_GH",
    },
  }
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const company = await getCompany()

  // Tells search engines this is a car dealer, where it is and how to reach it
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: company.name,
    slogan: company.slogan,
    description: company.about,
    url: SITE_URL,
    logo: company.logoUrl ? new URL(company.logoUrl, SITE_URL).toString() : undefined,
    telephone: company.phone,
    email: company.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.split(",").slice(0, 2).join(",").trim(),
      addressLocality: "Accra",
      addressCountry: "GH",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFab whatsapp={company.whatsapp} name={company.name} />
    </>
  )
}
