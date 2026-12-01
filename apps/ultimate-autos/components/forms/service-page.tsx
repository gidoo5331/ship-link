import type { LucideIcon } from "lucide-react"
import { MessageCircle } from "lucide-react"
import type { Company } from "@/types"

// Layout for the Sell and Import pages: header, steps on the left, form on the right
export default function ServicePage({
  company,
  icon: Icon,
  title,
  description,
  steps,
  formTitle,
  whatsappText,
  children,
}: {
  company: Company
  icon: LucideIcon
  title: string
  description: string
  steps: { title: string; body: string }[]
  formTitle: string
  whatsappText: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-white">
      <div className="bg-gradient-to-br from-navy to-royal py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8">
          <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-white/30 text-white sm:flex">
            <Icon className="h-8 w-8" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h1>
            <p className="mt-2 text-base text-blue-100 sm:text-lg">{description}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-navy">How it works</h2>
          <ol className="mt-6 space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-royal font-heading text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-sans text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-green-200 bg-green-50 p-6">
            <p className="text-sm text-green-800">Prefer to chat? Send us a message on WhatsApp.</p>
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-border p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-navy">{formTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
