"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowDownLeft, Plus, Send, QrCode, TrendingUp, ChevronRight, Sparkles, Receipt } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { useApp } from "@/components/app-provider"
import { currentUser, transactions } from "@/lib/mock-data"

function formatBalance(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount)
}

function QuickAction({ icon: Icon, label, color }: { icon: React.ElementType; label: string; color: string }) {
  return (
    <button className="flex flex-col items-center gap-2">
      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}>
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </button>
  )
}

function TransactionItem({ transaction }: { transaction: typeof transactions[0] }) {
  const isPositive = transaction.type === "received" || transaction.type === "hidden_found"
  const iconMap = {
    sent: ArrowUpRight,
    received: ArrowDownLeft,
    hidden_found: Sparkles,
    premium: Receipt,
    loan: Send,
  }
  const Icon = iconMap[transaction.type]

  return (
    <div className="flex items-center gap-3 py-3">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
        isPositive ? "bg-airpay-green/15 text-airpay-green" : "bg-secondary text-muted-foreground"
      }`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex flex-1 flex-col">
        <span className="text-sm font-medium text-foreground">{transaction.description}</span>
        <div className="flex items-center gap-1.5">
          <Avatar className="h-4 w-4">
            <AvatarImage src={transaction.user.avatar} alt={transaction.user.name} />
            <AvatarFallback className="text-[8px]">{transaction.user.name[0]}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{transaction.user.name}</span>
          <span className="text-xs text-muted-foreground">{"  "}{"  "}{transaction.timestamp}</span>
        </div>
      </div>
      <span className={`text-sm font-bold ${isPositive ? "text-airpay-green" : "text-foreground"}`}>
        {isPositive ? "+" : "-"}
        {"$"}
        {transaction.amount.toFixed(2)}
      </span>
    </div>
  )
}

export function Wallet() {
  const { balance } = useApp()
  const [showFull, setShowFull] = useState(true)

  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      {/* Balance Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-airpay-green/20 via-secondary to-airpay-gold/10 p-6">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-airpay-green/10" />
        <div className="absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-airpay-gold/10" />

        <div className="relative">
          <p className="text-sm text-muted-foreground">Total Balance</p>
          <h2 className="mt-1 text-4xl font-bold tracking-tight text-foreground">
            {showFull ? formatBalance(balance) : "****.**"}
          </h2>
          <button
            onClick={() => setShowFull(!showFull)}
            className="mt-1 text-xs text-muted-foreground underline"
          >
            {showFull ? "Hide" : "Show"}
          </button>

          <div className="mt-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-airpay-green" />
            <span className="text-sm font-medium text-airpay-green">
              {"+$342.50 this week"}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center justify-around">
        <QuickAction
          icon={Send}
          label="Send"
          color="bg-airpay-green/15 text-airpay-green"
        />
        <QuickAction
          icon={QrCode}
          label="Receive"
          color="bg-airpay-gold/15 text-airpay-gold"
        />
        <QuickAction
          icon={Plus}
          label="Add Money"
          color="bg-secondary text-foreground"
        />
        <QuickAction
          icon={ArrowUpRight}
          label="Withdraw"
          color="bg-secondary text-foreground"
        />
      </div>

      {/* Earnings Summary */}
      <div className="rounded-2xl bg-card p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Social Earnings</h3>
          <button className="flex items-center gap-1 text-xs text-airpay-green">
            {"View all"}
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-secondary p-3 text-center">
            <p className="text-lg font-bold text-foreground">{"$12.4k"}</p>
            <p className="text-[10px] text-muted-foreground">Total earned</p>
          </div>
          <div className="rounded-xl bg-secondary p-3 text-center">
            <p className="text-lg font-bold text-airpay-green">{"$342"}</p>
            <p className="text-[10px] text-muted-foreground">This week</p>
          </div>
          <div className="rounded-xl bg-secondary p-3 text-center">
            <p className="text-lg font-bold text-airpay-gold">{"92"}</p>
            <p className="text-[10px] text-muted-foreground">Trust score</p>
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
          <button className="text-xs text-airpay-green">See all</button>
        </div>
        <div className="mt-2 flex flex-col divide-y divide-border">
          {transactions.map((tx) => (
            <TransactionItem key={tx.id} transaction={tx} />
          ))}
        </div>
      </div>
    </div>
  )
}
