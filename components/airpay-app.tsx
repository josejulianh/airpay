"use client"

import { AppProvider, useApp } from "@/components/app-provider"
import { TopBar } from "@/components/top-bar"
import { BottomNav } from "@/components/bottom-nav"
import { Feed } from "@/components/feed"
import { Wallet } from "@/components/wallet"
import { Profile } from "@/components/profile"
import { Discover } from "@/components/discover"
import { Lending } from "@/components/lending"
import { HiddenMap } from "@/components/hidden-map"
import { PayModal } from "@/components/pay-modal"

function AppContent() {
  const { screen } = useApp()

  return (
    <div className="mx-auto flex h-dvh max-w-md flex-col overflow-hidden bg-background">
      <TopBar />
      <main className="flex-1 overflow-y-auto scrollbar-hide">
        {screen === "feed" && <Feed />}
        {screen === "discover" && <Discover />}
        {screen === "map" && <HiddenMap />}
        {screen === "wallet" && <Wallet />}
        {screen === "lending" && <Lending />}
        {screen === "profile" && <Profile />}
      </main>
      <BottomNav />
      <PayModal />
    </div>
  )
}

export function AirPayApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
