import type { Metadata } from "next"
import { getCompany } from "@/lib/content"
import ServicePage from "@/components/forms/service-page"
import { CarArt } from "@/components/layout/header-art"
import { MessageCircle, Tag } from "lucide-react"
import SellForm from "@/components/forms/sell-form"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Sell Your Car — ${company.name}`,
    description: "Get the best value for your car.",
  }
}

// TODO(copy): the steps aren't on the flyer — confirm with Ultimate Autos
const steps = [
  { title: "Tell us about your car", body: "Fill in the form with the make, model, year and condition." },
  { title: "Get an offer", body: "We'll call you, may ask for a few photos, and give you an offer." },
  { title: "Get paid", body: "Bring the car in for a quick check, sign the papers and get paid." },
]

export default async function SellPage() {
  const company = await getCompany()
  return (
    <ServicePage
      company={company}
      eyebrow="Sell"
      title="Sell Your Car"
      description="Get the best value for your car. Tell us about it and we'll come back with an offer."
      steps={steps}
      formTitle="Your Car's Details"
      whatsappText={`Hi ${company.name}, I'd like to sell my car.`}
      aside={
        <CarArt
          chips={[
            { icon: Tag, label: "Sell your car", value: "Quick, fair offer" },
            { icon: MessageCircle, label: "Or chat on WhatsApp", value: company.phone },
          ]}
        />
      }
    >
      <SellForm />
    </ServicePage>
  )
}
