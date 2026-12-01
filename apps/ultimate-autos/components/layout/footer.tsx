import Link from "next/link"
import { getCompany } from "@/lib/content"
import Wordmark from "./wordmark"
import { navLinks } from "./nav-links"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export default async function Footer() {
  const company = await getCompany()
  // max-lg:[body:has(#car-bar)_&]:pb-20 — extra room on phones when a car page's
  // fixed contact bar would cover the end of the footer
  return (
    <footer className="bg-navy text-blue-100/80 max-lg:[body:has(#car-bar)_&]:pb-20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <Wordmark company={company} inverted />
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-sky-300">
              {company.slogan}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <a href={`tel:${company.phone}`} className="hover:text-white">{company.phone}</a>
              </li>
              {company.email && (
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                  <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
                </li>
              )}
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-blue-100/60">
          <p>{company.tagline}</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
