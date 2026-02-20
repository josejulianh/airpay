"use client"

import { useState } from "react"
import { Landing } from "@/components/landing"
import { AirPayApp } from "@/components/airpay-app"

export default function Page() {
  const [entered, setEntered] = useState(false)

  if (entered) {
    return <AirPayApp />
  }

  return <Landing onEnterApp={() => setEntered(true)} />
}
