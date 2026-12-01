"use client"

import { usePathname } from "next/navigation"
import { MessageCircle } from "lucide-react"

// Always-visible WhatsApp button. Hidden on a car's page, which has its own
// contact bar on phones and contact buttons beside the form on desktop.
export default function WhatsAppFab({ whatsapp, name }: { whatsapp: string; name: string }) {
  const pathname = usePathname()
  if (/^\/cars\/[^/]+/.test(pathname)) return null

  return (
    <a
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi ${name}, I have a question.`)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#1b7f3e] pl-4 pr-4 text-white shadow-xl shadow-black/20 transition-all hover:bg-[#176b34] sm:pr-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-[15px] font-semibold sm:inline">Chat with us</span>
    </a>
  )
}
