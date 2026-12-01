import Hero from "@/components/home/hero"
import Services from "@/components/home/services"
import VisitUs from "@/components/home/visit-us"
import SellImportBand from "@/components/home/sell-import-band"
import CarRow from "@/components/cars/car-row"
import { getCars, getRentals } from "@/lib/content"

export default async function Home() {
  const [cars, rentals] = await Promise.all([getCars(), getRentals()])

  return (
    <>
      <Hero />
      <Services />
      <CarRow
        eyebrow="Buy"
        title="Cars available now"
        cars={cars}
        href="/cars"
        mode="sale"
        className="bg-slate-50"
      />
      <CarRow
        eyebrow="Rent"
        title="Cars for rent"
        subtitle="Flexible short & long term rentals."
        cars={rentals}
        href="/rent"
        mode="rent"
      />
      <SellImportBand />
      <VisitUs />
    </>
  )
}
