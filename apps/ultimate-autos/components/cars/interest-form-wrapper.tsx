"use client"

import dynamic from "next/dynamic"
import type { ComponentProps } from "react"

const InterestForm = dynamic(() => import("./interest-form"), { ssr: false })

export default function InterestFormWrapper(props: ComponentProps<typeof InterestForm>) {
  return <InterestForm {...props} />
}
