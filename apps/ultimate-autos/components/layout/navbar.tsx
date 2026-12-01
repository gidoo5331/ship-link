import { getCompany } from "@/lib/content"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import Wordmark from "./wordmark"
import MobileMenu from "./mobile-menu"
import DesktopNav from "./desktop-nav"

export default async function Navbar() {
  const company = await getCompany()
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Wordmark company={company} />

          <nav className="hidden items-center gap-6 lg:flex">
            <DesktopNav />
            <Button asChild size="lg" className="h-9 bg-navy px-4 hover:bg-navy/90">
              <a href={`tel:${company.phone}`}>
                <Phone />
                {company.phone}
              </a>
            </Button>
          </nav>

          <MobileMenu phone={company.phone} />
        </div>
      </div>
    </header>
  )
}
