"use client"

import { useState } from "react"
import Image from "next/image"
import { Settings, ChevronRight, Shield, Star, Edit3, Grid3X3, DollarSign, Users, TrendingUp } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { currentUser, posts } from "@/lib/mock-data"

export function Profile() {
  const [activeTab, setActiveTab] = useState<"posts" | "earned" | "backed">("posts")

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-lg font-bold text-foreground">{currentUser.username}</h2>
        <button className="text-muted-foreground hover:text-foreground" aria-label="Settings">
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="flex flex-col items-center gap-4 px-4 pb-6">
        <div className="relative">
          <div className="rounded-full bg-gradient-to-br from-airpay-green to-airpay-gold p-0.5">
            <Avatar className="h-24 w-24 border-4 border-background">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
            </Avatar>
          </div>
          <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-airpay-green text-primary-foreground" aria-label="Edit profile">
            <Edit3 className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-2">
            <h3 className="text-xl font-bold text-foreground">{currentUser.name}</h3>
            <Badge variant="outline" className="border-airpay-green/50 text-airpay-green">
              {"Verified"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{currentUser.username}</p>
        </div>

        {/* Stats Row */}
        <div className="flex w-full max-w-xs items-center justify-around rounded-2xl bg-card p-4">
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{"3.2k"}</span>
            <span className="text-xs text-muted-foreground">Followers</span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">{"891"}</span>
            <span className="text-xs text-muted-foreground">Following</span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div className="flex flex-col items-center">
            <span className="text-lg font-bold text-airpay-green">{"$12.4k"}</span>
            <span className="text-xs text-muted-foreground">Earned</span>
          </div>
        </div>

        {/* Trust Score */}
        <div className="w-full max-w-xs rounded-2xl bg-card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-airpay-green" />
              <span className="text-sm font-semibold text-foreground">Trust Score</span>
            </div>
            <span className="text-lg font-bold text-airpay-green">{currentUser.trustScore}</span>
          </div>
          <Progress value={currentUser.trustScore} className="mt-2 h-2 bg-secondary [&>div]:bg-airpay-green" />
          <div className="mt-2 flex items-center gap-1">
            <Star className="h-3 w-3 fill-airpay-gold text-airpay-gold" />
            <span className="text-xs text-muted-foreground">
              {"Top 8% of AirPay users"}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        {[
          { id: "posts" as const, icon: Grid3X3, label: "Posts" },
          { id: "earned" as const, icon: DollarSign, label: "Earned" },
          { id: "backed" as const, icon: Users, label: "Backed" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "border-b-2 border-airpay-green text-foreground"
                : "text-muted-foreground"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4">
        {activeTab === "posts" && (
          <div className="grid grid-cols-3 gap-1">
            {posts.map((post) =>
              post.image ? (
                <div key={post.id} className="relative aspect-square overflow-hidden rounded-lg">
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                  <div className="absolute bottom-1 left-1 flex items-center gap-0.5 rounded-full bg-background/80 px-1.5 py-0.5 backdrop-blur-sm">
                    <DollarSign className="h-3 w-3 text-airpay-green" />
                    <span className="text-[10px] font-bold text-foreground">
                      {post.totalPaid >= 1000 ? `${(post.totalPaid / 1000).toFixed(1)}k` : post.totalPaid.toFixed(0)}
                    </span>
                  </div>
                </div>
              ) : null
            )}
          </div>
        )}

        {activeTab === "earned" && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl bg-card p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-airpay-green" />
                <span className="text-sm font-semibold text-foreground">Earnings Overview</span>
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pay received</span>
                  <span className="font-semibold text-foreground">{"$8,240.00"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Premium content</span>
                  <span className="font-semibold text-foreground">{"$2,890.00"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Hidden money claimed</span>
                  <span className="font-semibold text-foreground">{"$1,320.00"}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Total</span>
                  <span className="font-bold text-airpay-green">{"$12,450.00"}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "backed" && (
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">{"Loans you've backed will appear here"}</p>
            <button className="flex items-center gap-1 text-sm font-medium text-airpay-green">
              {"Explore lending"}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
