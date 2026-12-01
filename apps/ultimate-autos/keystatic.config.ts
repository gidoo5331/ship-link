import { collection, config, fields, singleton } from "@keystatic/core"

// Where edits are saved (NEXT_PUBLIC_KEYSTATIC_STORAGE):
// - "local" (default): straight to the files in this folder. For development.
// - "cloud": editors sign in with Keystatic Cloud (just an email); saves are
//   committed to GitHub, which triggers a redeploy. Best for clients.
// - "github": editors sign in with a GitHub account that can write to the repo.
// The deployed site needs "cloud" or "github" because its filesystem is read-only.
// NEXT_PUBLIC_ because the editor UI runs in the browser.
const REPO = (process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO ?? "gidoo5331/ship-link") as `${string}/${string}`

const storage = (() => {
  switch (process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE) {
    // the site lives in a monorepo folder, so remote saves go under it
    case "cloud":
      return { kind: "cloud", pathPrefix: "apps/ultimate-autos" } as const
    case "github":
      return { kind: "github", repo: REPO, pathPrefix: "apps/ultimate-autos" } as const
    default:
      return { kind: "local" } as const
  }
})()

// Keystatic Cloud project, e.g. "my-team/ultimate-autos" (from keystatic.cloud)
const cloud = process.env.NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT
  ? { project: process.env.NEXT_PUBLIC_KEYSTATIC_CLOUD_PROJECT }
  : undefined

const currency = (label: string, defaultValue: "USD" | "GHS") =>
  fields.select({
    label,
    options: [
      { label: "Cedis (GH₵)", value: "GHS" },
      { label: "US dollars ($) — shown with a cedi estimate", value: "USD" },
    ],
    defaultValue,
  })

export default config({
  storage,
  ...(cloud && { cloud }),
  ui: {
    brand: { name: "Ultimate Autos website" },
    navigation: {
      Company: ["company"],
      Cars: ["cars"],
    },
  },

  singletons: {
    company: singleton({
      label: "Company details",
      path: "content/company",
      format: { data: "json" },
      schema: {
        name: fields.text({ label: "Company name", validation: { isRequired: true } }),
        logo: fields.image({
          label: "Logo",
          description: "Leave empty to show the built-in shield mark.",
          directory: "public/images/company",
          publicPath: "/images/company/",
        }),
        slogan: fields.text({ label: "Slogan", description: "e.g. Trusted • Reliable • Premium" }),
        tagline: fields.text({ label: "Tagline", description: "One line shown in the footer and About page" }),
        heroHeading: fields.text({ label: "Home page banner", description: "e.g. Open for Business" }),
        heroSubheading: fields.text({ label: "Home page intro", multiline: true }),
        about: fields.text({ label: "About the company", multiline: true }),
        phone: fields.text({ label: "Phone", description: "As people should dial it, e.g. 0248890977" }),
        whatsapp: fields.text({
          label: "WhatsApp number",
          description: "Digits only, with country code, e.g. 233248890977",
          validation: { pattern: { regex: /^\d{8,15}$|^$/, message: "Digits only, with the country code" } },
        }),
        email: fields.text({ label: "Email", description: "Leave empty to hide it" }),
        address: fields.text({ label: "Address" }),
      },
    }),
  },

  collections: {
    cars: collection({
      label: "Cars",
      slugField: "title",
      path: "content/cars/*",
      format: { data: "json" },
      columns: ["forSale", "price", "available"],
      schema: {
        title: fields.slug({
          name: { label: "Listing name", description: "e.g. 2021 Toyota Camry — also sets the web address" },
        }),
        available: fields.checkbox({
          label: "Available",
          description: "Untick when sold — it disappears from the listings",
          defaultValue: true,
        }),

        // ── Selling ──
        forSale: fields.checkbox({ label: "For sale", defaultValue: true }),
        price: fields.integer({
          label: "Sale price",
          description: "Leave empty to show “Price on request”",
          validation: { min: 0 },
        }),
        currency: currency("Sale price currency", "USD"),
        importToOrder: fields.text({
          label: "Imported to order — delivery time",
          description: "Only if the car is not in Ghana yet, e.g. 4–6 weeks. Leave empty if it's here.",
        }),

        // ── Renting ──
        forRent: fields.checkbox({ label: "For rent", defaultValue: false }),
        rentalRate: fields.integer({ label: "Rental rate", validation: { min: 0 } }),
        rentalCurrency: currency("Rental rate currency", "GHS"),
        rentalUnit: fields.select({
          label: "Rental rate is per",
          options: [
            { label: "Day", value: "DAY" },
            { label: "Week", value: "WEEK" },
            { label: "Month", value: "MONTH" },
          ],
          defaultValue: "DAY",
        }),
        rentalNotes: fields.text({
          label: "Rental notes",
          description: "e.g. With driver. GH₵2,000 refundable deposit.",
        }),

        // ── Details ──
        make: fields.text({ label: "Make", validation: { isRequired: true } }),
        model: fields.text({ label: "Model", validation: { isRequired: true } }),
        // text, not integer: the number field would show 2021 as "2,021"
        year: fields.text({
          label: "Year",
          validation: { isRequired: true, pattern: { regex: /^(19|20)\d{2}$/, message: "A 4-digit year, e.g. 2021" } },
        }),
        mileage: fields.integer({ label: "Mileage (km)", validation: { min: 0 } }),
        engine: fields.text({ label: "Engine", description: "e.g. 2.5L" }),
        transmission: fields.select({
          label: "Transmission",
          options: [
            { label: "Automatic", value: "Automatic" },
            { label: "Manual", value: "Manual" },
          ],
          defaultValue: "Automatic",
        }),
        fuel: fields.select({
          label: "Fuel",
          options: [
            { label: "Petrol", value: "Petrol" },
            { label: "Diesel", value: "Diesel" },
            { label: "Hybrid", value: "Hybrid" },
            { label: "Electric", value: "Electric" },
          ],
          defaultValue: "Petrol",
        }),
        color: fields.text({ label: "Colour" }),
        condition: fields.select({
          label: "Condition",
          options: [
            { label: "Foreign Used", value: "Foreign Used" },
            { label: "Locally Used", value: "Locally Used" },
            { label: "Brand New", value: "Brand New" },
          ],
          defaultValue: "Foreign Used",
        }),
        description: fields.text({ label: "Description", multiline: true }),
        images: fields.array(
          fields.image({
            label: "Photo",
            directory: "public/images/cars",
            publicPath: "/images/cars/",
            validation: { isRequired: true },
          }),
          {
            label: "Photos",
            description: "The first photo is the cover. JPG, PNG or WebP.",
            itemLabel: (props) => props.value?.filename.split("/").pop() ?? "Photo",
          },
        ),
        features: fields.array(fields.text({ label: "Feature" }), {
          label: "Features",
          description: "Short highlights, e.g. “Reverse camera”",
          itemLabel: (props) => props.value || "Feature",
        }),
      },
    }),
  },
})
