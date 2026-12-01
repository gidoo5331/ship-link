import type { Metadata } from "next"
import { Ship } from "lucide-react"
import { getCompany } from "@/lib/content"
import ServicePage from "@/components/forms/service-page"
import ImportForm from "@/components/forms/import-form"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Import a Car — ${company.name}`,
    description: "Import cars from abroad, hassle-free.",
  }
}

// TODO(copy): the steps aren't on the flyer — confirm with Ultimate Autos
const steps = [
  { title: "Tell us the car you want", body: "Make, model, year and your budget — as much or as little as you know." },
  { title: "Get options and a quote", body: "We find cars that match and give you the full cost, including shipping and duty." },
  { title: "We handle the rest", body: "We buy, ship and clear the car, then hand it over to you in Accra." },
]

export default async function ImportPage() {
  const company = await getCompany()
  return (
    <ServicePage
      company={company}
      icon={Ship}
      title="Import a Car"
      description="Import cars from abroad, hassle-free"
      steps={steps}
      formTitle="The Car You Want"
      whatsappText={`Hi ${company.name}, I'd like to import a car.`}
    >
      <ImportForm />
    </ServicePage>
  )
}
