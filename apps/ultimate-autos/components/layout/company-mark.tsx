import type { Company } from "@/types"
import { cn } from "@/lib/utils"

// The company's logo file if set, otherwise a shield mark in the brand colours
export default function CompanyMark({ company, className }: { company: Company; className?: string }) {
  if (company.logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- logo file, any size
      <img src={company.logoUrl} alt="" className={cn("h-9 w-9 object-contain", className)} />
    )
  }

  return (
    <svg viewBox="0 0 40 46" aria-hidden="true" className={cn("h-9 w-8", className)}>
      <path
        d="M20 2 37 7v14c0 11-7.4 19-17 23C10.4 40 3 32 3 21V7L20 2Z"
        fill="var(--royal)"
      />
      <path
        d="M20 5.4 34 9.6V21c0 9.3-6.1 16.2-14 19.7C12.1 37.2 6 30.3 6 21V9.6L20 5.4Z"
        fill="white"
      />
      {/* car silhouette */}
      <path
        d="M9.5 19.5c2.6-.3 4.2-2.6 7.2-3.3 3.6-.8 7.4-.3 10.2 1.4 1.4.8 2.6 1.6 3.6 1.9.6.2.9.7.9 1.3v.7H9.2v-.8c0-.6.1-1.1.3-1.2Z"
        fill="var(--navy)"
      />
      {/* chevrons */}
      <path d="M9 25.5 20 31l11-5.5V29l-11 5.6L9 29v-3.5Z" fill="var(--royal)" />
      <path d="M11 31.5 20 36l9-4.5V34l-9 4.4-9-4.4v-2.5Z" fill="var(--navy)" />
    </svg>
  )
}
