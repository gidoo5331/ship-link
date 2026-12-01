"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FormError, SpamTrap, inputCls } from "./field"
import FormSuccess from "./form-success"
import { submitLead } from "@/lib/leads"
import { cn } from "@/lib/utils"

const TIMELINES = ["As soon as possible", "Within 3 months", "Within 6 months", "Just exploring"] as const

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(9, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your city or region"),
  car: z.string().min(3, "Please tell us the car you want").max(150),
  years: z.string().max(60).optional(),
  budget: z.string().max(60).optional(),
  timeline: z.enum(TIMELINES, { message: "Please choose a timeline" }),
  notes: z.string().max(400, "Please keep this under 400 characters").optional(),
  website: z.string().optional(),
})

type FormData = z.infer<typeof schema>

// The leads API has no import-request fields yet, so the details go in customRequest
function describe(d: FormData): string {
  return [
    `IMPORT REQUEST: ${d.car.trim()}`,
    d.years?.trim() && `Year: ${d.years.trim()}`,
    d.budget?.trim() && `Budget: ${d.budget.trim()}`,
    `When: ${d.timeline}`,
    d.notes?.trim() && `Notes: ${d.notes.trim()}`,
  ]
    .filter(Boolean)
    .join(" · ")
}

export default function ImportForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setServerError(null)
    const error = await submitLead({
      fullName: data.fullName,
      phone: data.phone,
      location: data.location,
      customRequest: describe(data),
      website: data.website,
    })
    if (error) setServerError(error)
    else setSubmitted(true)
  }

  if (submitted) {
    return (
      <FormSuccess
        title="Request Received!"
        message="We'll look for the car you want and get back to you within 24 hours with options and a quote."
      />
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <SpamTrap {...register("website")} />

      <Field label="Car You Want" error={errors.car?.message} className="sm:col-span-2">
        <input {...register("car")} placeholder="e.g. Toyota Land Cruiser Prado" className={inputCls} aria-invalid={!!errors.car} />
      </Field>

      <Field label="Year (Optional)">
        <input {...register("years")} placeholder="e.g. 2020 or newer" className={inputCls} />
      </Field>

      <Field label="Budget (Optional)">
        <input {...register("budget")} placeholder="e.g. USD 30,000" className={inputCls} />
      </Field>

      <Field label="When do you need it?" error={errors.timeline?.message} className="sm:col-span-2">
        <select
          {...register("timeline")}
          defaultValue=""
          className={cn(inputCls, "appearance-none")}
          aria-invalid={!!errors.timeline}
        >
          <option value="" disabled>Choose…</option>
          {TIMELINES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Anything else? (Optional)" error={errors.notes?.message} className="sm:col-span-2">
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="e.g. Colour, fuel type, left-hand drive, from the US or Japan"
          className={cn(inputCls, "resize-none")}
          aria-invalid={!!errors.notes}
        />
      </Field>

      <div className="border-t border-border pt-4 sm:col-span-2">
        <p className="text-sm font-semibold text-foreground">Your details</p>
      </div>

      <Field label="Full Name" error={errors.fullName?.message} className="sm:col-span-2">
        <input {...register("fullName")} placeholder="e.g. Kofi Mensah" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>

      <Field label="Phone Number" error={errors.phone?.message}>
        <input {...register("phone")} type="tel" placeholder="e.g. 0244 000 000" className={inputCls} aria-invalid={!!errors.phone} />
      </Field>

      <Field label="Your City / Region" error={errors.location?.message}>
        <input {...register("location")} placeholder="e.g. Accra" className={inputCls} aria-invalid={!!errors.location} />
      </Field>

      <div className="space-y-4 sm:col-span-2">
        <FormError message={serverError} />
        <Button type="submit" size="lg" className="h-11 w-full bg-navy text-base hover:bg-navy/90" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="animate-spin" />}
          {isSubmitting ? "Sending…" : "Request a Quote"}
        </Button>
      </div>
    </form>
  )
}
