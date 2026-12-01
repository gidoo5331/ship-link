import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

// Gold-bar label + navy heading, as used by the home page sections
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  inverted = false,
}: {
  eyebrow: string
  title: string
  intro?: ReactNode
  className?: string
  inverted?: boolean
}) {
  return (
    <div className={className}>
      <p
        className={cn(
          "flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.12em]",
          inverted ? "text-sky-300" : "text-royal"
        )}
      >
        <span className="h-[3px] w-7 rounded-full bg-gold" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl",
          inverted ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-3 max-w-2xl text-base leading-7", inverted ? "text-blue-100" : "text-slate-600")}>{intro}</p>
      )}
    </div>
  )
}
