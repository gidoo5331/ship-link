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

const CONDITIONS = ["Excellent", "Good", "Fair", "Needs work"] as const

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(9, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your city or region"),
  car: z.string().min(3, "Please enter the make and model").max(100),
  year: z.string().regex(/^(19|20)\d{2}$/, "Please enter the year, e.g. 2018"),
  mileage: z.string().max(60).optional(),
  condition: z.enum(CONDITIONS, { message: "Please choose a condition" }),
  askingPrice: z.string().max(60).optional(),
  notes: z.string().max(400, "Please keep this under 400 characters").optional(),
  website: z.string().optional(),
})

type FormData = z.infer<typeof schema>

// The leads API has no sell-request fields yet, so the details go in customRequest
function describe(d: FormData): string {
  return [
    `SELL MY CAR: ${d.year} ${d.car.trim()}`,
    d.mileage?.trim() && `Mileage: ${d.mileage.trim()}`,
    `Condition: ${d.condition}`,
    d.askingPrice?.trim() && `Asking: ${d.askingPrice.trim()}`,
    d.notes?.trim() && `Notes: ${d.notes.trim()}`,
  ]
    .filter(Boolean)
    .join(" · ")
}

export default function SellForm() {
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
        title="Thanks — we've got your car's details"
        message="We'll call you within 24 hours with an offer, and may ask for a few photos on WhatsApp."
      />
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <SpamTrap {...register("website")} />

      <Field label="Make & Model" error={errors.car?.message} className="sm:col-span-2">
        <input {...register("car")} placeholder="e.g. Toyota Camry" className={inputCls} aria-invalid={!!errors.car} />
      </Field>

      <Field label="Year" error={errors.year?.message}>
        <input {...register("year")} inputMode="numeric" placeholder="e.g. 2018" className={inputCls} aria-invalid={!!errors.year} />
      </Field>

      <Field label="Mileage (Optional)">
        <input {...register("mileage")} placeholder="e.g. 85,000 km" className={inputCls} />
      </Field>

      <Field label="Condition" error={errors.condition?.message}>
        <select
          {...register("condition")}
          defaultValue=""
          className={cn(inputCls, "appearance-none")}
          aria-invalid={!!errors.condition}
        >
          <option value="" disabled>Choose…</option>
          {CONDITIONS.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </Field>

      <Field label="Asking Price (Optional)">
        <input {...register("askingPrice")} placeholder="e.g. GH₵120,000" className={inputCls} />
      </Field>

      <Field label="Anything else? (Optional)" error={errors.notes?.message} className="sm:col-span-2">
        <textarea
          {...register("notes")}
          rows={3}
          placeholder="e.g. Full service history, new tyres, minor scratch on the bumper"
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
          {isSubmitting ? "Sending…" : "Get an Offer"}
        </Button>
      </div>
    </form>
  )
}
