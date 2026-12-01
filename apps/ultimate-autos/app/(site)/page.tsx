import Hero from "@/components/home/hero"
import Services from "@/components/home/services"
import ContactStrip from "@/components/home/contact-strip"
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
        title="Cars for Sale"
        subtitle="A selection of what's available right now."
        cars={cars}
        href="/cars"
        mode="sale"
        className="bg-slate-50"
      />
      <CarRow
        title="Cars for Rent"
        subtitle="Flexible short & long term rentals."
        cars={rentals}
        href="/rent"
        mode="rent"
      />
      <SellImportBand />
      <ContactStrip />
    </>
  )
}
