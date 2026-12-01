"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { isActive, navLinks } from "./nav-links"

export default function DesktopNav() {
  const pathname = usePathname()
  return (
    <>
      {navLinks.map(({ label, href }) => {
        const active = isActive(pathname, href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative py-1 text-sm font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-royal after:transition-transform",
              active ? "text-navy after:scale-x-100" : "text-muted-foreground after:scale-x-0 hover:text-navy"
            )}
          >
            {label}
          </Link>
        )
      })}
    </>
  )
}
