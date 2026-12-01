import type { Company } from "@/types"

// This site's own company details — each company's site has its own copy.
// Only the catalog (products, cars, categories) comes from the ShipLink API.
export const company: Company = {
  name: "Frank Ventures",
  tagline: "Premium Foreign-Used Cars, Delivered to Your Door",
  heroHeading: "Find Your Perfect Car — Delivered Across Ghana",
  heroSubheading:
    "Browse quality foreign-used vehicles and connect with our verified agents in your city. No guesswork. No middlemen. Just your next car.",
  about:
    "Frank Ventures connects Ghanaians with the finest foreign-used vehicles from Japan, UK, and the US. We work with a verified network of agents across the country to ensure every customer gets personal, trustworthy service — no matter where they are.",
  phone: "+233 24 000 0000",
  whatsapp: "233240000000", // digits only, with country code — used for wa.me links
  email: "info@frankventures.com",
  address: "Tema Port Road, Tema, Greater Accra, Ghana",
  logoUrl: "", // e.g. "/images/logo.png" in public/; empty shows the initials
}
