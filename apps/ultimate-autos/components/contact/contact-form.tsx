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
  email: z.union([z.literal(""), z.string().email("Please enter a valid email address")]).optional(),
  message: z
    .string()
    .min(10, "Please write at least a sentence so we know how to help")
    .max(900, "Please keep this under 900 characters"),
  website: z.string().optional(),
})

type FormData = z.infer<typeof schema>

// Messages go to the portal's leads like the other forms, with the text in customRequest
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setServerError(null)
    const email = data.email?.trim()
    const error = await submitLead({
      fullName: data.fullName,
      phone: data.phone,
      customRequest: `MESSAGE: ${data.message.trim()}${email ? ` · Email: ${email}` : ""}`,
      website: data.website,
    })
    if (error) setServerError(error)
    else setSubmitted(true)
  }

  if (submitted) {
    return <FormSuccess title="Message Sent!" message="We'll get back to you within 24 hours." />
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <SpamTrap {...register("website")} />

      <Field label="Full Name" error={errors.fullName?.message}>
        <input {...register("fullName")} placeholder="e.g. Kwame Asante" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>

      <Field label="Phone Number" error={errors.phone?.message}>
        <input {...register("phone")} type="tel" placeholder="e.g. 0244 000 000" className={inputCls} aria-invalid={!!errors.phone} />
      </Field>

      <Field label="Email Address (Optional)" error={errors.email?.message}>
        <input {...register("email")} type="email" placeholder="e.g. kwame@email.com" className={inputCls} aria-invalid={!!errors.email} />
      </Field>

      <Field label="Message" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Tell us how we can help — buying, selling, renting or importing a car."
          className={cn(inputCls, "resize-none")}
          aria-invalid={!!errors.message}
        />
      </Field>

      <FormError message={serverError} />

      <Button type="submit" size="lg" className="h-11 w-full bg-navy text-base hover:bg-navy/90" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="animate-spin" />}
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  )
}
