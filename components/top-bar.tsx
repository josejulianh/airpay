"use client"

import { Bell, DollarSign } from "lucide-react"
import { useApp } from "@/components/app-provider"

export function TopBar() {
  const { screen, balance } = useApp()

  const titles: Record<string, string> = {
    feed: "AirPay",
    discover: "Discover",
    map: "Hidden Map",
    wallet: "Wallet",
    lending: "Lending",
    profile: "Profile",
  }

  return (
    <header className="flex items-center justify-between border-b border-border bg-background/95 px-4 py-3 backdrop-blur-md">
      <h1 className="text-xl font-bold tracking-tight text-foreground">
        {screen === "feed" ? (
          <span className="flex items-center gap-1">
            <span className="font-mono text-airpay-green">{"$"}</span>
            <span>AirPay</span>
          </span>
        ) : (
          titles[screen]
        )}
      </h1>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-airpay-green/10 px-2.5 py-1">
          <DollarSign className="h-3.5 w-3.5 text-airpay-green" />
          <span className="text-xs font-bold text-airpay-green">
            {balance.toFixed(2)}
          </span>
        </div>
        <button className="relative text-muted-foreground hover:text-foreground" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-airpay-green" />
        </button>
      </div>
    </header>
  )
}
