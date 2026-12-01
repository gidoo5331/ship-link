import Link from "next/link"
import type { ReactNode } from "react"
import { ChevronRight } from "lucide-react"

// The light header every inner page uses: gold-bar label, navy heading, optional
// intro and extras (e.g. a count), matching the home page hero.
export default function PageHeader({
  eyebrow,
  title,
  intro,
  crumb,
  aside,
  children,
}: {
  eyebrow: string
  title: string
  intro?: ReactNode
  crumb?: string // breadcrumb label for this page, after Home
  aside?: ReactNode // right-hand visual on desktop (see header-art.tsx)
  children?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden border-b border-[#d8e0ee] bg-[#f4f7fc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_90px,oklch(0.47_0.2_263/0.045)_90px,oklch(0.47_0.2_263/0.045)_91px)]"
      />
      <div
        className={`relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 ${
          aside ? "lg:grid-cols-[1.1fr_1fr] lg:py-12" : ""
        }`}
      >
        <div>
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-navy">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-foreground">{crumb}</span>
          </nav>
        )}
        <p className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-royal">
          <span className="h-[3px] w-7 rounded-full bg-gold" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-5xl">
          {title}
        </h1>
        {intro && <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{intro}</p>}
        {children}
        </div>
        {aside && <div className="relative hidden h-[300px] lg:block">{aside}</div>}
      </div>
    </div>
  )
}
