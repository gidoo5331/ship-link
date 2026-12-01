import type { Metadata } from "next"
import { getCompany, getRentals } from "@/lib/content"
import CarListing from "@/components/cars/car-listing"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Rent a Car — ${company.name}`,
    description: "Flexible short & long term rentals.",
  }
}

export default async function RentPage() {
  const [company, rentals] = await Promise.all([getCompany(), getRentals()])
  return (
    <CarListing
      eyebrow="Rent"
      crumb="Rent a car"
      title="Rent a Car"
      subtitle="Flexible short & long term rentals"
      cars={rentals}
      mode="rent"
      empty={
        <>
          <p className="text-lg font-medium text-foreground">No rentals listed right now.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Message us with your dates and we&apos;ll tell you what&apos;s available.
          </p>
          <Button asChild className="mt-6 bg-green-600 hover:bg-green-700" size="lg">
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi ${company.name}, I'd like to rent a car.`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle />
              Ask on WhatsApp
            </a>
          </Button>
        </>
      }
    />
  )
}
