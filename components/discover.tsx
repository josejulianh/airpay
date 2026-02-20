"use client"

import { Search, TrendingUp, Trophy, Flame, Crown, ChevronRight } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { topCreators, users } from "@/lib/mock-data"

function CreatorCard({ rank, user, weeklyEarnings }: typeof topCreators[0]) {
  const rankColors = {
    1: "from-airpay-gold/30 to-airpay-gold/5 border-airpay-gold/30",
    2: "from-secondary to-card border-border",
    3: "from-secondary to-card border-border",
  }
  const rankIcons = {
    1: Crown,
    2: Trophy,
    3: Flame,
  }
  const RankIcon = rankIcons[rank as keyof typeof rankIcons] || Flame

  return (
    <div className={`flex items-center gap-4 rounded-2xl border bg-gradient-to-r p-4 ${rankColors[rank as keyof typeof rankColors] || rankColors[3]}`}>
      <div className="flex h-10 w-10 items-center justify-center">
        {rank === 1 ? (
          <RankIcon className="h-6 w-6 text-airpay-gold" />
        ) : (
          <span className="text-lg font-bold text-muted-foreground">{"#"}{rank}</span>
        )}
      </div>
      <Avatar className={`h-12 w-12 ${rank === 1 ? "ring-2 ring-airpay-gold" : ""}`}>
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{user.name[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <span className="text-sm font-semibold text-foreground">{user.name}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{user.username}</span>
          <Badge variant="outline" className="h-4 border-airpay-green/50 px-1 text-[10px] text-airpay-green">
            {"$"}
          </Badge>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-airpay-green">
          {"$"}
          {weeklyEarnings >= 1000 ? `${(weeklyEarnings / 1000).toFixed(1)}k` : weeklyEarnings}
        </p>
        <p className="text-[10px] text-muted-foreground">this week</p>
      </div>
    </div>
  )
}

function TrendingTag({ tag, amount }: { tag: string; amount: string }) {
  return (
    <button className="flex items-center gap-2 rounded-xl bg-card px-4 py-3 transition-colors hover:bg-airpay-surface-hover">
      <Flame className="h-4 w-4 text-airpay-gold" />
      <div className="flex-1 text-left">
        <span className="text-sm font-medium text-foreground">{"#"}{tag}</span>
      </div>
      <span className="text-xs font-semibold text-airpay-green">{amount}</span>
    </button>
  )
}

export function Discover() {
  return (
    <div className="flex flex-col gap-6 px-4 py-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search creators, posts, tags..."
          className="w-full rounded-xl bg-card py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-airpay-green/50"
          aria-label="Search"
        />
      </div>

      {/* Top Creators */}
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-airpay-green" />
            <h3 className="text-sm font-semibold text-foreground">Top Earners</h3>
          </div>
          <button className="flex items-center gap-1 text-xs text-airpay-green">
            {"See rankings"}
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {topCreators.map((creator) => (
            <CreatorCard key={creator.rank} {...creator} />
          ))}
        </div>
      </div>

      {/* Trending Challenges */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Trending Challenges</h3>
          <button className="text-xs text-airpay-green">View all</button>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <TrendingTag tag="100DollarDay" amount="$24.5k pool" />
          <TrendingTag tag="PayItForward" amount="$18.2k pool" />
          <TrendingTag tag="HiddenGems" amount="$12.8k pool" />
          <TrendingTag tag="FoodieRewards" amount="$8.4k pool" />
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-foreground">Browse Categories</h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { name: "Travel", count: "12.4k posts", color: "bg-airpay-green/10 text-airpay-green" },
            { name: "Food", count: "8.9k posts", color: "bg-airpay-gold/10 text-airpay-gold" },
            { name: "Tech", count: "15.2k posts", color: "bg-airpay-green/10 text-airpay-green" },
            { name: "Fitness", count: "6.7k posts", color: "bg-airpay-gold/10 text-airpay-gold" },
          ].map((cat) => (
            <button
              key={cat.name}
              className="flex flex-col gap-1 rounded-xl bg-card p-4 text-left transition-colors hover:bg-airpay-surface-hover"
            >
              <span className={`w-fit rounded-lg px-2 py-0.5 text-xs font-medium ${cat.color}`}>
                {cat.name}
              </span>
              <span className="text-xs text-muted-foreground">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
