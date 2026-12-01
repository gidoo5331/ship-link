import { MessageCircle } from "lucide-react"
import type { Company } from "@/types"
import PageHeader from "@/components/layout/page-header"
import type { ReactNode } from "react"

// Layout for the Sell and Import pages. The form comes first on phones (it's
// what people came for); on desktop the steps sit beside it.
export default function ServicePage({
  company,
  eyebrow,
  title,
  description,
  steps,
  formTitle,
  whatsappText,
  aside,
  children,
}: {
  company: Company
  eyebrow: string
  title: string
  description: string
  steps: { title: string; body: string }[]
  formTitle: string
  whatsappText: string
  aside?: ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="bg-white">
      <PageHeader eyebrow={eyebrow} title={title} intro={description} crumb={title} aside={aside} />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-8">
        <div className="order-2 lg:order-1">
          <h2 className="text-xl font-bold text-navy">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-[#d8e0ee] bg-[#f4f7fc] p-5">
                <p className="font-heading text-2xl font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-heading text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl bg-navy p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-blue-100">Prefer to chat? Send us a message on WhatsApp.</p>
            <a
              href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[#1b7f3e] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#176b34]"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp
            </a>
          </div>
        </div>

        <div className="order-1 self-start rounded-2xl border border-[#d8e0ee] bg-white p-5 shadow-xl shadow-navy/5 sm:p-8 lg:sticky lg:top-24 lg:order-2">
          <h2 className="text-xl font-bold text-navy">{formTitle}</h2>
          <p className="mt-1 text-sm text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  )
}
