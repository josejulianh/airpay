"use client"

import { useState, createContext, useContext, type ReactNode } from "react"

type Screen = "feed" | "discover" | "map" | "wallet" | "lending" | "profile"

interface AppContextType {
  screen: Screen
  setScreen: (screen: Screen) => void
  balance: number
  setBalance: (balance: number) => void
  showPayModal: boolean
  setShowPayModal: (show: boolean) => void
  payTarget: { name: string; postId: string } | null
  setPayTarget: (target: { name: string; postId: string } | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useApp must be used within AppProvider")
  return context
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("feed")
  const [balance, setBalance] = useState(2847.50)
  const [showPayModal, setShowPayModal] = useState(false)
  const [payTarget, setPayTarget] = useState<{ name: string; postId: string } | null>(null)

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        balance,
        setBalance,
        showPayModal,
        setShowPayModal,
        payTarget,
        setPayTarget,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
