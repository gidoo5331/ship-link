import localFont from "next/font/local"
import "./globals.css"
import { cn } from "@/lib/utils"

// Fonts ship with the site (app/fonts/, from Fontsource, SIL Open Font Licence) instead of
// next/font/google: Google font downloads fail in Turbopack builds on Vercel.
const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
})
// bold geometric headings, close to the flyer's lettering
const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin-600.woff2", weight: "600" },
    { path: "./fonts/montserrat-latin-700.woff2", weight: "700" },
    { path: "./fonts/montserrat-latin-800.woff2", weight: "800" },
  ],
  variable: "--font-heading",
  display: "swap",
})

// Shared by the public site (app/(site)) and the content editor (app/keystatic).
// The site's header and footer live in app/(site)/layout.tsx.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", inter.variable, montserrat.variable)}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}
