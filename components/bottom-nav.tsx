"use client"

import { Home, Compass, MapPin, WalletCards, HandCoins, User } from "lucide-react"
import { useApp } from "@/components/app-provider"

type Screen = "feed" | "discover" | "map" | "wallet" | "lending" | "profile"

const navItems: { id: Screen; label: string; icon: React.ElementType }[] = [
  { id: "feed", label: "Feed", icon: Home },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "map", label: "Map", icon: MapPin },
  { id: "wallet", label: "Wallet", icon: WalletCards },
  { id: "lending", label: "Lending", icon: HandCoins },
  { id: "profile", label: "Profile", icon: User },
]

export function BottomNav() {
  const { screen, setScreen } = useApp()

  return (
    <nav className="flex items-center justify-around border-t border-border bg-background/95 px-2 pb-6 pt-2 backdrop-blur-md" role="navigation" aria-label="Main navigation">
      {navItems.map((item) => {
        const isActive = screen === item.id
        return (
          <button
            key={item.id}
            onClick={() => setScreen(item.id)}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${
              isActive ? "text-airpay-green" : "text-muted-foreground"
            }`}
            aria-label={item.label}
            aria-current={isActive ? "page" : undefined}
          >
            <item.icon className={`h-5 w-5 ${isActive ? "stroke-[2.5]" : ""}`} />
            <span className="text-[10px] font-medium">{item.label}</span>
            {isActive && (
              <div className="h-1 w-1 rounded-full bg-airpay-green" />
            )}
          </button>
        )
      })}
    </nav>
  )
}
