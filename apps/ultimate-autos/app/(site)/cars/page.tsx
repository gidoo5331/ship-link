import type { Metadata } from "next"
import Link from "next/link"
import { getCars, getCompany } from "@/lib/content"
import CarListing from "@/components/cars/car-listing"
import { Button } from "@/components/ui/button"

export async function generateMetadata(): Promise<Metadata> {
  const company = await getCompany()
  return {
    title: `Buy a Car — ${company.name}`,
    description: "Purchase your dream car with ease.",
  }
}

export default async function CarsPage() {
  const cars = await getCars()
  return (
    <CarListing
      eyebrow="Buy"
      crumb="Buy a car"
      title="Buy a Car"
      subtitle="Purchase your dream car with ease"
      cars={cars}
      mode="sale"
      empty={
        <>
          <p className="text-lg font-medium text-foreground">No cars for sale right now.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Tell us what you&apos;re looking for and we can import it for you.
          </p>
          <Button asChild className="mt-6 bg-navy hover:bg-navy/90" size="lg">
            <Link href="/import">Request an import</Link>
          </Button>
        </>
      }
    />
  )
}
