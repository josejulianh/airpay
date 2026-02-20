"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { DollarSign, MessageCircle, Share2, Bookmark, Lock, Sparkles, MoreHorizontal, Eye } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/components/app-provider"
import { posts as feedPosts, users } from "@/lib/mock-data"
import type { Post } from "@/lib/mock-data"

function formatMoney(amount: number) {
  return amount >= 1000
    ? `$${(amount / 1000).toFixed(1)}k`
    : `$${amount.toFixed(2)}`
}

function PayButton({ post }: { post: Post }) {
  const { setShowPayModal, setPayTarget } = useApp()
  const [animate, setAnimate] = useState(false)
  const [localPaid, setLocalPaid] = useState(post.totalPaid)
  const [localPaidBy, setLocalPaidBy] = useState(post.paidBy)
  const [hasPaid, setHasPaid] = useState(false)

  const handlePay = useCallback(() => {
    if (!hasPaid) {
      setAnimate(true)
      setLocalPaid((p) => p + 1)
      setLocalPaidBy((p) => p + 1)
      setHasPaid(true)
      setTimeout(() => setAnimate(false), 600)
    } else {
      setPayTarget({ name: post.user.name, postId: post.id })
      setShowPayModal(true)
    }
  }, [hasPaid, post.user.name, post.id, setPayTarget, setShowPayModal])

  return (
    <button
      onClick={handlePay}
      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 font-semibold text-sm transition-all duration-300 ${
        hasPaid
          ? "bg-airpay-green/20 text-airpay-green"
          : "bg-airpay-green text-primary-foreground hover:brightness-110"
      } ${animate ? "scale-110" : "scale-100"}`}
      aria-label={`Pay ${post.user.name}`}
    >
      <DollarSign className="h-4 w-4" />
      <span>{formatMoney(localPaid)}</span>
      <span className="text-xs opacity-70">
        {"  "}
        {localPaidBy}
      </span>
    </button>
  )
}

function HiddenMoneyBanner({ post }: { post: Post }) {
  const [found, setFound] = useState(false)

  if (!post.hasHiddenMoney) return null

  return (
    <button
      onClick={() => setFound(true)}
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-500 ${
        found
          ? "bg-airpay-gold/20 text-airpay-gold"
          : "bg-secondary text-muted-foreground hover:bg-airpay-surface-hover"
      }`}
    >
      <Sparkles className={`h-4 w-4 ${found ? "text-airpay-gold" : ""}`} />
      {found ? (
        <span className="font-semibold">
          {"You found "}
          {formatMoney(post.hiddenAmount || 0)}
          {"! Added to wallet"}
        </span>
      ) : (
        <span>
          {"Hidden money inside! "}
          <span className="italic opacity-70">{post.hiddenClue}</span>
        </span>
      )}
    </button>
  )
}

function PremiumOverlay({ price }: { price: number }) {
  const [unlocked, setUnlocked] = useState(false)

  if (unlocked) return null

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl bg-background/80 backdrop-blur-md">
      <Lock className="h-8 w-8 text-airpay-gold" />
      <p className="text-sm font-medium text-foreground">Premium Content</p>
      <button
        onClick={() => setUnlocked(true)}
        className="rounded-lg bg-airpay-gold px-6 py-2 text-sm font-bold text-accent-foreground transition-all hover:brightness-110"
      >
        {"Unlock for $"}
        {price.toFixed(2)}
      </button>
    </div>
  )
}

export function PostCard({ post }: { post: Post }) {
  const [bookmarked, setBookmarked] = useState(false)

  return (
    <article className="border-b border-border pb-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-airpay-green/30">
            <AvatarImage src={post.user.avatar} alt={post.user.name} />
            <AvatarFallback>{post.user.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-foreground">{post.user.name}</span>
              {post.user.verified && (
                <Badge variant="outline" className="h-4 border-airpay-green/50 px-1 text-[10px] text-airpay-green">
                  {"$"}
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
          </div>
        </div>
        <button className="text-muted-foreground hover:text-foreground" aria-label="More options">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Image */}
      {post.image && (
        <div className="relative aspect-square w-full overflow-hidden">
          <Image
            src={post.image}
            alt={post.caption}
            fill
            priority={post.id === "p1"}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 480px"
          />
          {post.isPremium && <PremiumOverlay price={post.premiumPrice || 0} />}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-1">
          <PayButton post={post} />
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground" aria-label="Comments">
            <MessageCircle className="h-5 w-5" />
            <span className="text-xs">{post.comments}</span>
          </button>
          <button className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground" aria-label="Share">
            <Share2 className="h-5 w-5" />
            <span className="text-xs">{post.shares}</span>
          </button>
          <button
            onClick={() => setBookmarked(!bookmarked)}
            className={`transition-colors ${bookmarked ? "text-airpay-gold" : "text-muted-foreground hover:text-foreground"}`}
            aria-label="Bookmark"
          >
            <Bookmark className={`h-5 w-5 ${bookmarked ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>

      {/* Caption */}
      <div className="px-4 pt-2">
        <p className="text-sm leading-relaxed text-foreground">
          <span className="font-semibold">{post.user.username}</span>{" "}
          {post.caption}
        </p>
      </div>

      {/* Hidden Money */}
      {post.hasHiddenMoney && (
        <div className="px-4 pt-2">
          <HiddenMoneyBanner post={post} />
        </div>
      )}

      {/* Earnings preview */}
      <div className="flex items-center gap-2 px-4 pt-2">
        <Eye className="h-3.5 w-3.5 text-muted-foreground" />
        <p className="text-xs text-muted-foreground">
          {post.paidBy}
          {" people have paid this post"}
        </p>
      </div>
    </article>
  )
}

export function Feed() {
  return (
    <div className="flex flex-col">
      {/* Stories / Top Earners bar */}
      <div className="flex gap-4 overflow-x-auto border-b border-border px-4 py-3 scrollbar-hide">
        {users.map((user) => (
          <div key={user.id} className="flex shrink-0 flex-col items-center gap-1">
            <div className="rounded-full bg-gradient-to-br from-airpay-green to-airpay-gold p-0.5">
              <Avatar className="h-14 w-14 border-2 border-background">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
            </div>
            <span className="max-w-[60px] truncate text-[10px] text-muted-foreground">{user.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>

      {/* Posts */}
      {feedPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
