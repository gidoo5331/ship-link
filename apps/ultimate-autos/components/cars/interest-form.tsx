"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FormError, SpamTrap, inputCls } from "@/components/forms/field"
import FormSuccess from "@/components/forms/form-success"
import { submitLead } from "@/lib/leads"
import { cn } from "@/lib/utils"

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(9, "Please enter a valid phone number"),
  location: z.string().min(2, "Please enter your city or region"),
  referralCode: z.string().optional(),
  website: z.string().optional(),
})

type FormData = z.infer<typeof schema>
type Mode = "buy" | "rent"

type Props = {
  productId: string
  productName: string
  canBuy: boolean
  canRent: boolean
}

export default function InterestForm({ productId, productName, canBuy, canRent }: Props) {
  const [mode, setMode] = useState<Mode>(canBuy ? "buy" : "rent")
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
      ...data,
      type: mode === "rent" ? "RENTAL" : "PURCHASE",
      productId,
      productName,
    })
    if (error) setServerError(error)
    else setSubmitted(true)
  }

  if (submitted) {
    return (
      <FormSuccess
        title="Request Received!"
        message={`We'll be in touch within 24 hours about ${mode === "rent" ? "renting" : "buying"} the ${productName}.`}
      />
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <SpamTrap {...register("website")} />

      {canBuy && canRent && (
        <div role="radiogroup" aria-label="I want to" className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          {(["buy", "rent"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={cn(
                "rounded-md py-2 text-sm font-semibold transition-colors",
                mode === m ? "bg-white text-navy shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {m === "buy" ? "Buy it" : "Rent it"}
            </button>
          ))}
        </div>
      )}

      <Field label="Full Name" error={errors.fullName?.message}>
        <input {...register("fullName")} placeholder="e.g. Kofi Mensah" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>

      <Field label="Phone Number" error={errors.phone?.message}>
        <input {...register("phone")} type="tel" placeholder="e.g. 0244 000 000" className={inputCls} aria-invalid={!!errors.phone} />
      </Field>

      <Field label="Your City / Region" error={errors.location?.message}>
        <input {...register("location")} placeholder="e.g. Accra" className={inputCls} aria-invalid={!!errors.location} />
      </Field>

      <Field
        label="Referred by someone? (Optional)"
        hint="Enter their name or agent code so we can thank them."
      >
        <input {...register("referralCode")} placeholder="e.g. AGENT-042 or Kwame Asante" className={inputCls} />
      </Field>

      <FormError message={serverError} />

      <Button type="submit" size="lg" className="h-11 w-full bg-navy text-base hover:bg-navy/90" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" />}
        {isSubmitting ? "Sending…" : mode === "rent" ? "Request to Rent" : "Submit Interest"}
      </Button>
    </form>
  )
}
