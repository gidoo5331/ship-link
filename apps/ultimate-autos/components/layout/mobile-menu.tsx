"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { isActive, navLinks } from "./nav-links"
import { cn } from "@/lib/utils"

export default function MobileMenu({ phone }: { phone: string }) {
  const pathname = usePathname()
  // the page the menu was opened on; navigating anywhere else closes it
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (value: boolean | ((v: boolean) => boolean)) =>
    setOpenOn((typeof value === "function" ? value(open) : value) ? pathname : null)

  // prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-muted"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-16 z-40 border-b border-border bg-white shadow-lg">
          <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(pathname, href) ? "page" : undefined}
                    className={cn(
                      "flex w-full rounded-lg px-3 py-3 text-base font-medium hover:bg-muted",
                      isActive(pathname, href) ? "bg-accent text-navy" : "text-foreground"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <Button asChild size="lg" className="h-11 w-full bg-navy hover:bg-navy/90">
                <a href={`tel:${phone}`}>
                  <Phone />
                  Call {phone}
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </div>
  )
}
