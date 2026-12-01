// Sends a form to Formspree (NEXT_PUBLIC_FORMSPREE_URL), which emails it to
// the company. Every form uses this: buy/rent interest, sell, import, contact.

export type LeadInput = {
  type?: "PURCHASE" | "RENTAL"
  fullName: string
  phone: string
  location?: string
  productId?: string
  productName?: string
  customRequest?: string // sell and import requests, contact messages
  referralCode?: string
  website?: string // spam trap
}

const GENERIC_ERROR = "Something went wrong. Please try again or contact us on WhatsApp."

// what the email subject says, e.g. "Rent: 2021 Toyota Camry"
function subject(input: LeadInput): string {
  if (input.productName) return `${input.type === "RENTAL" ? "Rent" : "Buy"}: ${input.productName}`
  const tag = input.customRequest?.split(":")[0]
  return tag === "SELL MY CAR" ? "Sell my car" : tag === "IMPORT REQUEST" ? "Import request" : "Website message"
}

// Returns an error message, or null on success
export async function submitLead(input: LeadInput): Promise<string | null> {
  // bots fill in the hidden field; pretend it worked
  if (input.website) return null

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_URL
  if (!endpoint) return "This form isn't set up yet. Please call or WhatsApp us instead."

  const fields: Record<string, string | undefined> = {
    _subject: `${subject(input)} — website`,
    Name: input.fullName,
    Phone: input.phone,
    Location: input.location?.trim() || undefined,
    Car: input.productName,
    Request: input.customRequest,
    "Referred by": input.referralCode?.trim() || undefined,
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(Object.entries(fields).filter(([, v]) => v))),
    })
    if (res.ok) return null
    if (res.status === 429) return "Too many requests — please wait a minute and try again."
    return GENERIC_ERROR
  } catch {
    return GENERIC_ERROR
  }
}
