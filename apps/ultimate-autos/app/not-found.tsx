import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import Navbar from "@/components/layout/navbar"
import Footer from "@/components/layout/footer"

// Root-level 404, so mistyped URLs get it too; it brings its own header and footer
export default function NotFound() {
  return (
    <>
    <Navbar />
    <main className="relative flex-1 overflow-hidden bg-[#f4f7fc]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent_0,transparent_90px,oklch(0.47_0.2_263/0.045)_90px,oklch(0.47_0.2_263/0.045)_91px)]"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:py-32">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9effa] text-royal">
          <Search className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-royal">Page not found</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          The car may have been sold, or the link may be wrong.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/cars"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-navy px-6 text-[15px] font-semibold text-white hover:bg-navy/90"
          >
            Browse cars
            <ArrowRight className="h-[18px] w-[18px]" />
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-lg border-[1.5px] border-navy px-6 text-[15px] font-semibold text-navy hover:bg-white"
          >
            Go home
          </Link>
        </div>
      </div>
    </main>
    <Footer />
    </>
  )
}
