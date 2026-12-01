// This site shows one company, set by NEXT_PUBLIC_COMPANY_SUBDOMAIN, so the
// same code can be deployed again for another company with different env.
// NEXT_PUBLIC_ because the interest form posts from the browser — the API
// rate-limits leads per visitor IP, which a server-side proxy would hide.
export function companyApiUrl(path = "") {
  const base = process.env.NEXT_PUBLIC_SHIPLINK_API_URL?.replace(/\/+$/, "")
  const subdomain = process.env.NEXT_PUBLIC_COMPANY_SUBDOMAIN
  if (!base || !subdomain) {
    throw new Error("Set NEXT_PUBLIC_SHIPLINK_API_URL and NEXT_PUBLIC_COMPANY_SUBDOMAIN in .env")
  }
  return `${base}/public/companies/${encodeURIComponent(subdomain)}${path}`
}
