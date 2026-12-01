import type { Metadata } from "next"
import { getCompany } from "@/lib/content"
import ServicePage from "@/components/forms/service-page"
import { CarArt } from "@/components/layout/header-art"
import { MapPin, Ship } from "lucide-react"
import ImportForm from "@/components/forms/import-form"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Import a Car — ${company.name}`,
    description: "Import cars from abroad, hassle-free.",
  }
}

// Steps from the "Ultimate Autos website" design canvas (Home artboard)
const steps = [
  { title: "Tell us the car you want", body: "Share the make, model, year and your budget on WhatsApp or through our import form." },
  { title: "We source it abroad", body: "We find matching cars from trusted sellers and send you the options to choose from." },
  { title: "Shipping and clearing", body: "We handle shipping to Ghana and port clearing, and keep you updated along the way." },
  { title: "Collect in Accra", body: "Pick up your car from us in East Legon, ready for the road." },
]

export default async function ImportPage() {
  const company = await getCompany()
  return (
    <ServicePage
      company={company}
      eyebrow="Import"
      title="Import a Car"
      description="Import cars from abroad, hassle-free. We handle it end to end."
      steps={steps}
      formTitle="The Car You Want"
      whatsappText={`Hi ${company.name}, I'd like to import a car.`}
      aside={
        <CarArt
          chips={[
            { icon: Ship, label: "Imported from abroad", value: "Hassle-free" },
            { icon: MapPin, label: "Collect in", value: "East Legon, Accra" },
          ]}
        />
      }
    >
      <ImportForm />
    </ServicePage>
  )
}
