// The flyer's four services, plus the usual pages
export const navLinks = [
  { label: "Buy", href: "/cars" },
  { label: "Rent", href: "/rent" },
  { label: "Sell", href: "/sell" },
  { label: "Import", href: "/import" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

// /cars/some-car counts as /cars
export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}
