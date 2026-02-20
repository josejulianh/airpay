"use client"

import { useState } from "react"
import { HandCoins, Shield, Clock, Users, ChevronRight, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { loanRequests } from "@/lib/mock-data"
import type { LoanRequest } from "@/lib/mock-data"

function LoanCard({ loan }: { loan: LoanRequest }) {
  const [backed, setBacked] = useState(false)
  const progress = (loan.funded / loan.amount) * 100
  const remaining = loan.amount - loan.funded

  return (
    <div className="rounded-2xl bg-card p-4">
      {/* User header */}
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10 ring-2 ring-border">
          <AvatarImage src={loan.user.avatar} alt={loan.user.name} />
          <AvatarFallback>{loan.user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{loan.user.name}</span>
            <Badge
              variant="outline"
              className={`h-5 text-[10px] ${
                loan.user.trustScore >= 90
                  ? "border-airpay-green/50 text-airpay-green"
                  : "border-airpay-gold/50 text-airpay-gold"
              }`}
            >
              <Shield className="mr-0.5 h-3 w-3" />
              {loan.user.trustScore}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">{loan.user.username}</p>
        </div>
        <Badge
          className={`${
            loan.status === "funded"
              ? "bg-airpay-green/15 text-airpay-green"
              : loan.status === "active"
              ? "bg-airpay-gold/15 text-airpay-gold"
              : "bg-secondary text-muted-foreground"
          } border-none`}
        >
          {loan.status === "funded" ? (
            <>
              <CheckCircle2 className="mr-1 h-3 w-3" />
              {"Funded"}
            </>
          ) : (
            <>
              <Clock className="mr-1 h-3 w-3" />
              {"Active"}
            </>
          )}
        </Badge>
      </div>

      {/* Purpose */}
      <p className="mt-3 text-sm leading-relaxed text-foreground">{loan.purpose}</p>

      {/* Progress */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            {"$"}
            {loan.funded}
            {" of $"}
            {loan.amount}
          </span>
          <span className="font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <Progress
          value={progress}
          className={`mt-1.5 h-2 bg-secondary ${
            loan.status === "funded" ? "[&>div]:bg-airpay-green" : "[&>div]:bg-airpay-gold"
          }`}
        />
      </div>

      {/* Details */}
      <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {loan.backers}
          {" backers"}
        </div>
        <div className="flex items-center gap-1">
          <TrendingUp className="h-3 w-3" />
          {loan.interest}
          {"% interest"}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {"Due "}
          {loan.dueDate}
        </div>
      </div>

      {/* Action */}
      {loan.status === "active" && (
        <button
          onClick={() => setBacked(true)}
          disabled={backed}
          className={`mt-3 w-full rounded-xl py-2.5 text-sm font-semibold transition-all ${
            backed
              ? "bg-airpay-green/15 text-airpay-green"
              : "bg-airpay-green text-primary-foreground hover:brightness-110"
          }`}
        >
          {backed ? "Backed!" : `Back this - $${remaining} remaining`}
        </button>
      )}
    </div>
  )
}

export function Lending() {
  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-foreground">P2P Lending</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {"Fund dreams. Earn returns. Build trust."}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-card p-4">
          <HandCoins className="h-5 w-5 text-airpay-green" />
          <p className="mt-2 text-lg font-bold text-foreground">{"$4,200"}</p>
          <p className="text-xs text-muted-foreground">Total lent</p>
        </div>
        <div className="rounded-2xl bg-card p-4">
          <TrendingUp className="h-5 w-5 text-airpay-gold" />
          <p className="mt-2 text-lg font-bold text-foreground">{"$180"}</p>
          <p className="text-xs text-muted-foreground">Interest earned</p>
        </div>
      </div>

      {/* Risk Notice */}
      <div className="flex items-start gap-3 rounded-xl bg-airpay-gold/10 p-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-airpay-gold" />
        <p className="text-xs leading-relaxed text-airpay-gold/80">
          {"P2P lending involves risk. Trust scores help guide decisions but don't guarantee repayment. Only lend what you can afford."}
        </p>
      </div>

      {/* Loan Requests */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Open Requests</h3>
          <button className="flex items-center gap-1 text-xs text-airpay-green">
            {"Request a loan"}
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-3">
          {loanRequests.map((loan) => (
            <LoanCard key={loan.id} loan={loan} />
          ))}
        </div>
      </div>
    </div>
  )
}
