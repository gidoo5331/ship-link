import { cn } from "@/lib/utils"

export const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal transition-colors aria-invalid:border-destructive aria-invalid:ring-destructive/20"

export function Field({
  label,
  error,
  hint,
  children,
  className,
}: {
  label: string
  error?: string
  hint?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {hint && !error && <span className="text-xs text-muted-foreground">{hint}</span>}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
      {message}
    </p>
  )
}

// Hidden field humans never fill in; bots usually do
export function SpamTrap(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
}
