import Link from "next/link"
import type { Company } from "@/types"
import CompanyMark from "./company-mark"
import { cn } from "@/lib/utils"

// Shield + stacked "ULTIMATE / AUTOS" lettering, as on the flyer
export default function Wordmark({ company, inverted = false }: { company: Company; inverted?: boolean }) {
  const [first, ...rest] = company.name.split(/\s+/)
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${company.name} home`}>
      {inverted && company.logoUrl ? (
        // the logo file has a white background: give it a tile on dark backgrounds
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
          <CompanyMark company={company} className="h-8 w-8" />
        </span>
      ) : (
        <CompanyMark company={company} className={company.logoUrl ? "h-11 w-11" : undefined} />
      )}
      <span
        className={cn(
          "font-heading text-[15px] font-extrabold uppercase leading-[1.05] tracking-wide",
          inverted ? "text-white" : "text-navy"
        )}
      >
        {first}
        {rest.length > 0 && (
          <>
            <br />
            <span className={inverted ? "text-sky-300" : "text-royal"}>{rest.join(" ")}</span>
          </>
        )}
      </span>
    </Link>
  )
}
