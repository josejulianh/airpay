"use client"

import { useState } from "react"
import { X, DollarSign, Minus, Plus } from "lucide-react"
import { useApp } from "@/components/app-provider"

const QUICK_AMOUNTS = [1, 2, 5, 10, 25, 50]

export function PayModal() {
  const { showPayModal, setShowPayModal, payTarget, balance, setBalance } = useApp()
  const [amount, setAmount] = useState(5)
  const [sent, setSent] = useState(false)

  if (!showPayModal || !payTarget) return null

  const handleSend = () => {
    if (amount > 0 && amount <= balance) {
      setBalance(balance - amount)
      setSent(true)
      setTimeout(() => {
        setSent(false)
        setShowPayModal(false)
        setAmount(5)
      }, 1500)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/60 backdrop-blur-sm">
      <div className="w-full max-w-md animate-in slide-in-from-bottom-4 duration-300 rounded-t-3xl bg-card p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-foreground">
            {"Pay "}
            {payTarget.name}
          </h3>
          <button
            onClick={() => {
              setShowPayModal(false)
              setSent(false)
              setAmount(5)
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-3 py-12">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-airpay-green/20">
              <DollarSign className="h-8 w-8 text-airpay-green" />
            </div>
            <p className="text-lg font-bold text-airpay-green">
              {"$"}
              {amount.toFixed(2)}
              {" sent!"}
            </p>
          </div>
        ) : (
          <>
            {/* Amount Display */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={() => setAmount(Math.max(0.5, amount - 0.5))}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground"
                aria-label="Decrease amount"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="text-center">
                <p className="text-4xl font-bold text-foreground">
                  {"$"}
                  {amount.toFixed(2)}
                </p>
              </div>
              <button
                onClick={() => setAmount(Math.min(balance, amount + 0.5))}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground"
                aria-label="Increase amount"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Amounts */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {QUICK_AMOUNTS.map((qa) => (
                <button
                  key={qa}
                  onClick={() => setAmount(qa)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                    amount === qa
                      ? "bg-airpay-green text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-airpay-surface-hover"
                  }`}
                >
                  {"$"}
                  {qa}
                </button>
              ))}
            </div>

            {/* Balance */}
            <p className="mt-4 text-center text-xs text-muted-foreground">
              {"Balance: $"}
              {balance.toFixed(2)}
            </p>

            {/* Send Button */}
            <button
              onClick={handleSend}
              disabled={amount > balance}
              className="mt-4 w-full rounded-xl bg-airpay-green py-3.5 text-sm font-bold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-50"
            >
              {"Send $"}
              {amount.toFixed(2)}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
