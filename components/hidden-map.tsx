"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { MapPin, DollarSign, Clock, Gift, Zap, ChevronUp, ChevronDown, Navigation, Plus, X, Eye, EyeOff, Trophy } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { hiddenDrops, type HiddenDrop } from "@/lib/mock-data"
import { useApp } from "@/components/app-provider"

const MAP_CENTER = { lat: 40.7530, lng: -73.9800 }
const MAP_BOUNDS = {
  minLat: 40.7350,
  maxLat: 40.7700,
  minLng: -73.9970,
  maxLng: -73.9600,
}

function latLngToXY(lat: number, lng: number, width: number, height: number) {
  const x = ((lng - MAP_BOUNDS.minLng) / (MAP_BOUNDS.maxLng - MAP_BOUNDS.minLng)) * width
  const y = ((MAP_BOUNDS.maxLat - lat) / (MAP_BOUNDS.maxLat - MAP_BOUNDS.minLat)) * height
  return { x, y }
}

function DropPin({ drop, width, height, isSelected, onSelect }: {
  drop: HiddenDrop
  width: number
  height: number
  isSelected: boolean
  onSelect: () => void
}) {
  const { x, y } = latLngToXY(drop.lat, drop.lng, width, height)
  const radiusPx = (drop.radius / 3000) * Math.min(width, height)

  const typeColors = {
    cash: { bg: "bg-airpay-green", ring: "ring-airpay-green/30", pulse: "bg-airpay-green/20", text: "text-airpay-green" },
    gift: { bg: "bg-airpay-gold", ring: "ring-airpay-gold/30", pulse: "bg-airpay-gold/20", text: "text-airpay-gold" },
    challenge: { bg: "bg-[oklch(0.7_0.2_30)]", ring: "ring-[oklch(0.7_0.2_30)]/30", pulse: "bg-[oklch(0.7_0.2_30)]/20", text: "text-[oklch(0.7_0.2_30)]" },
  }

  const colors = typeColors[drop.type]
  const TypeIcon = drop.type === "cash" ? DollarSign : drop.type === "gift" ? Gift : Zap

  if (drop.claimed) {
    return (
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: x, top: y }}
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-muted/50 opacity-40">
          <MapPin className="h-3 w-3 text-muted-foreground" />
        </div>
      </div>
    )
  }

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y }}
    >
      {/* Radius ring */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${colors.ring} ${colors.pulse} transition-all duration-700`}
        style={{
          width: radiusPx * 2,
          height: radiusPx * 2,
          opacity: isSelected ? 0.5 : 0.2,
          borderWidth: isSelected ? 2 : 1,
        }}
      />

      {/* Pulse animation */}
      {!drop.claimed && (
        <div
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full ${colors.pulse}`}
          style={{ width: 32, height: 32, animationDuration: "2s" }}
        />
      )}

      {/* Pin */}
      <button
        onClick={onSelect}
        className={`relative z-10 flex items-center justify-center rounded-full border-2 transition-all duration-200 ${
          isSelected
            ? `${colors.bg} h-12 w-12 border-foreground shadow-lg shadow-airpay-green/30 scale-110`
            : `${colors.bg} h-8 w-8 border-background/50 hover:scale-110`
        }`}
        aria-label={`Hidden ${drop.type}: $${drop.amount}`}
      >
        <TypeIcon className={`${isSelected ? "h-5 w-5" : "h-4 w-4"} text-background`} />
      </button>

      {/* Amount label */}
      {isSelected && (
        <div className={`absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full ${colors.bg} px-2.5 py-0.5 text-xs font-bold text-background shadow-lg`}>
          ${drop.amount.toFixed(0)}
        </div>
      )}
    </div>
  )
}

function DropCard({ drop, onClaim, onClose }: {
  drop: HiddenDrop
  onClaim: () => void
  onClose: () => void
}) {
  const typeConfig = {
    cash: { icon: DollarSign, label: "Cash Drop", color: "text-airpay-green", bg: "bg-airpay-green/10", badgeBg: "bg-airpay-green" },
    gift: { icon: Gift, label: "Gift Drop", color: "text-airpay-gold", bg: "bg-airpay-gold/10", badgeBg: "bg-airpay-gold" },
    challenge: { icon: Zap, label: "Challenge", color: "text-[oklch(0.7_0.2_30)]", bg: "bg-[oklch(0.7_0.2_30)]/10", badgeBg: "bg-[oklch(0.7_0.2_30)]" },
  }

  const config = typeConfig[drop.type]

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${config.bg}`}>
            <config.icon className={`h-5 w-5 ${config.color}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">{config.label}</span>
              <Badge variant="secondary" className={`${config.badgeBg} border-0 text-[10px] text-background`}>
                ${drop.amount.toFixed(0)}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">by {drop.user.name}</p>
          </div>
        </div>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Clue */}
      <div className="mt-3 rounded-xl bg-secondary/50 p-3">
        <p className="text-xs font-medium text-muted-foreground">Clue</p>
        <p className="mt-1 text-sm text-foreground italic">{`"${drop.clue}"`}</p>
      </div>

      {/* Meta */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span className="text-xs">{drop.expiresIn}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Navigation className="h-3.5 w-3.5" />
            <span className="text-xs">{drop.radius}m radius</span>
          </div>
        </div>
        <Avatar className="h-6 w-6 border border-border">
          <AvatarImage src={drop.user.avatar} alt={drop.user.name} />
          <AvatarFallback>{drop.user.name[0]}</AvatarFallback>
        </Avatar>
      </div>

      {/* Action */}
      <Button
        onClick={onClaim}
        className={`mt-3 w-full ${config.badgeBg} text-background hover:opacity-90`}
      >
        {drop.type === "challenge" ? "Accept Challenge" : "I'm Here - Claim It"}
      </Button>
    </div>
  )
}

function HideMoneySheet({ onClose, onHide }: {
  onClose: () => void
  onHide: (amount: number, clue: string, type: HiddenDrop["type"]) => void
}) {
  const [amount, setAmount] = useState("")
  const [clue, setClue] = useState("")
  const [type, setType] = useState<HiddenDrop["type"]>("cash")

  const quickAmounts = [5, 10, 25, 50, 100]

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Hide Money</h3>
        <button onClick={onClose} className="text-muted-foreground hover:text-foreground" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Type */}
      <div className="mt-3 flex gap-2">
        {([
          { value: "cash" as const, icon: DollarSign, label: "Cash" },
          { value: "gift" as const, icon: Gift, label: "Gift" },
          { value: "challenge" as const, icon: Zap, label: "Challenge" },
        ]).map((t) => (
          <button
            key={t.value}
            onClick={() => setType(t.value)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition-all ${
              type === t.value
                ? "bg-airpay-green text-background"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Amount */}
      <div className="mt-3">
        <label className="text-xs font-medium text-muted-foreground">Amount</label>
        <div className="mt-1 flex items-center gap-2 rounded-xl bg-secondary/50 px-3 py-2">
          <DollarSign className="h-4 w-4 text-airpay-green" />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="flex-1 bg-transparent text-lg font-bold text-foreground outline-none placeholder:text-muted-foreground/50"
          />
        </div>
        <div className="mt-2 flex gap-1.5">
          {quickAmounts.map((q) => (
            <button
              key={q}
              onClick={() => setAmount(String(q))}
              className={`flex-1 rounded-lg py-1.5 text-xs font-medium transition-all ${
                amount === String(q)
                  ? "bg-airpay-green/20 text-airpay-green"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              ${q}
            </button>
          ))}
        </div>
      </div>

      {/* Clue */}
      <div className="mt-3">
        <label className="text-xs font-medium text-muted-foreground">
          {type === "challenge" ? "Challenge Description" : "Write a Clue"}
        </label>
        <textarea
          value={clue}
          onChange={(e) => setClue(e.target.value)}
          placeholder={
            type === "challenge"
              ? "Describe the challenge they need to complete..."
              : "Give them a hint to find it..."
          }
          rows={2}
          className="mt-1 w-full resize-none rounded-xl bg-secondary/50 px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
        />
      </div>

      <Button
        onClick={() => {
          if (amount && clue) onHide(parseFloat(amount), clue, type)
        }}
        disabled={!amount || !clue}
        className="mt-3 w-full bg-airpay-green text-background hover:bg-airpay-green/90 disabled:opacity-40"
      >
        <MapPin className="mr-2 h-4 w-4" />
        Drop It Here
      </Button>
    </div>
  )
}

// SVG Map background with streets
function MapGrid({ width, height }: { width: number; height: number }) {
  return (
    <svg width={width} height={height} className="absolute inset-0">
      <defs>
        <pattern id="grid-small" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="oklch(0.2 0.008 250)" strokeWidth="0.5" />
        </pattern>
        <pattern id="grid-large" width="80" height="80" patternUnits="userSpaceOnUse">
          <rect width="80" height="80" fill="url(#grid-small)" />
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="oklch(0.25 0.01 250)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-large)" />

      {/* Simulated major streets */}
      {/* Horizontal avenues */}
      <line x1="0" y1={height * 0.2} x2={width} y2={height * 0.2} stroke="oklch(0.22 0.008 250)" strokeWidth="3" />
      <line x1="0" y1={height * 0.4} x2={width} y2={height * 0.4} stroke="oklch(0.22 0.008 250)" strokeWidth="3" />
      <line x1="0" y1={height * 0.55} x2={width} y2={height * 0.55} stroke="oklch(0.25 0.01 250)" strokeWidth="5" />
      <line x1="0" y1={height * 0.7} x2={width} y2={height * 0.7} stroke="oklch(0.22 0.008 250)" strokeWidth="3" />
      <line x1="0" y1={height * 0.85} x2={width} y2={height * 0.85} stroke="oklch(0.22 0.008 250)" strokeWidth="3" />

      {/* Vertical streets */}
      <line x1={width * 0.15} y1="0" x2={width * 0.15} y2={height} stroke="oklch(0.22 0.008 250)" strokeWidth="2" />
      <line x1={width * 0.35} y1="0" x2={width * 0.35} y2={height} stroke="oklch(0.22 0.008 250)" strokeWidth="2" />
      <line x1={width * 0.5} y1="0" x2={width * 0.5} y2={height} stroke="oklch(0.25 0.01 250)" strokeWidth="4" />
      <line x1={width * 0.65} y1="0" x2={width * 0.65} y2={height} stroke="oklch(0.22 0.008 250)" strokeWidth="2" />
      <line x1={width * 0.85} y1="0" x2={width * 0.85} y2={height} stroke="oklch(0.22 0.008 250)" strokeWidth="2" />

      {/* Diagonal (Broadway-like) */}
      <line x1={width * 0.1} y1="0" x2={width * 0.7} y2={height} stroke="oklch(0.23 0.008 250)" strokeWidth="3" strokeDasharray="none" />

      {/* Park block */}
      <rect x={width * 0.15} y={height * 0.05} width={width * 0.2} height={height * 0.12} rx="8" fill="oklch(0.15 0.03 155)" opacity="0.3" />
      <rect x={width * 0.6} y={height * 0.3} width={width * 0.15} height={height * 0.08} rx="6" fill="oklch(0.15 0.03 155)" opacity="0.2" />

      {/* Street labels */}
      <text x={width * 0.5} y={height * 0.55 - 6} textAnchor="middle" fill="oklch(0.35 0.01 250)" fontSize="9" fontFamily="monospace">42nd St</text>
      <text x={width * 0.5 + 6} y={height * 0.3} textAnchor="start" fill="oklch(0.35 0.01 250)" fontSize="9" fontFamily="monospace" transform={`rotate(90, ${width * 0.5 + 6}, ${height * 0.3})`}>5th Ave</text>
      <text x={width * 0.25} y={height * 0.09} textAnchor="middle" fill="oklch(0.3 0.03 155)" fontSize="8" fontFamily="monospace">Central Park</text>
    </svg>
  )
}

export function HiddenMap() {
  const { balance, setBalance } = useApp()
  const containerRef = useRef<HTMLDivElement>(null)
  const [dims, setDims] = useState({ width: 400, height: 600 })
  const [selectedDrop, setSelectedDrop] = useState<HiddenDrop | null>(null)
  const [showHide, setShowHide] = useState(false)
  const [drops, setDrops] = useState(hiddenDrops)
  const [showList, setShowList] = useState(false)
  const [filter, setFilter] = useState<"all" | "cash" | "gift" | "challenge">("all")
  const [claimedId, setClaimedId] = useState<string | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDims({ width: entry.contentRect.width, height: entry.contentRect.height })
      }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const filteredDrops = filter === "all" ? drops : drops.filter((d) => d.type === filter)
  const activeDrops = drops.filter((d) => !d.claimed)
  const totalHidden = drops.reduce((sum, d) => sum + (d.claimed ? 0 : d.amount), 0)

  const handleClaim = useCallback((drop: HiddenDrop) => {
    setClaimedId(drop.id)
    setTimeout(() => {
      setDrops((prev) => prev.map((d) => d.id === drop.id ? { ...d, claimed: true } : d))
      setBalance(balance + drop.amount)
      setSelectedDrop(null)
      setClaimedId(null)
    }, 1500)
  }, [balance, setBalance])

  const handleHide = useCallback((amount: number, clue: string, type: HiddenDrop["type"]) => {
    const newDrop: HiddenDrop = {
      id: `hd-new-${Date.now()}`,
      lat: MAP_CENTER.lat + (Math.random() - 0.5) * 0.01,
      lng: MAP_CENTER.lng + (Math.random() - 0.5) * 0.01,
      amount,
      clue,
      user: { id: "me", name: "You", username: "@you", avatar: "/images/avatar-4.jpg", balance: 0, earned: 0, trustScore: 92, followers: 0, following: 0, verified: true },
      radius: 100,
      claimed: false,
      expiresIn: "24h 00m",
      type,
    }
    setDrops((prev) => [...prev, newDrop])
    setBalance(balance - amount)
    setShowHide(false)
  }, [balance, setBalance])

  return (
    <div className="relative flex h-full flex-col">
      {/* Stats bar */}
      <div className="flex items-center justify-between border-b border-border bg-card/80 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 animate-pulse rounded-full bg-airpay-green" />
            <span className="text-xs font-semibold text-foreground">{activeDrops.length} drops</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-3 w-3 text-airpay-gold" />
            <span className="text-xs font-medium text-airpay-gold">${totalHidden.toFixed(0)} hidden</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {(["all", "cash", "gift", "challenge"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium capitalize transition-all ${
                filter === f
                  ? "bg-airpay-green text-background"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Map area */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden bg-background">
        <MapGrid width={dims.width} height={dims.height} />

        {/* User location indicator */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: latLngToXY(MAP_CENTER.lat, MAP_CENTER.lng, dims.width, dims.height).x,
            top: latLngToXY(MAP_CENTER.lat, MAP_CENTER.lng, dims.width, dims.height).y,
          }}
        >
          <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-blue-500/10" style={{ animationDuration: "3s" }} />
          <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10" />
          <div className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-blue-500 shadow-lg shadow-blue-500/30">
            <div className="h-1.5 w-1.5 rounded-full bg-background" />
          </div>
        </div>

        {/* Drop pins */}
        {filteredDrops.map((drop) => (
          <DropPin
            key={drop.id}
            drop={drop}
            width={dims.width}
            height={dims.height}
            isSelected={selectedDrop?.id === drop.id}
            onSelect={() => setSelectedDrop(selectedDrop?.id === drop.id ? null : drop)}
          />
        ))}

        {/* Claim success overlay */}
        {claimedId && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/60 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3 animate-in zoom-in-75 duration-300">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-airpay-green shadow-xl shadow-airpay-green/30">
                <DollarSign className="h-10 w-10 text-background" />
              </div>
              <span className="text-2xl font-bold text-foreground">Money Found!</span>
              <span className="text-lg font-semibold text-airpay-green">
                +${drops.find((d) => d.id === claimedId)?.amount.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom sheet area */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-3 pb-3">
        {/* Selected drop card */}
        {selectedDrop && !showHide && !selectedDrop.claimed && (
          <DropCard
            drop={selectedDrop}
            onClaim={() => handleClaim(selectedDrop)}
            onClose={() => setSelectedDrop(null)}
          />
        )}

        {/* Hide money sheet */}
        {showHide && (
          <HideMoneySheet
            onClose={() => setShowHide(false)}
            onHide={handleHide}
          />
        )}

        {/* List view */}
        {showList && !selectedDrop && !showHide && (
          <div className="max-h-64 overflow-y-auto rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border p-3">
              <h3 className="text-sm font-bold text-foreground">Nearby Drops</h3>
              <button onClick={() => setShowList(false)} className="text-muted-foreground" aria-label="Close list">
                <X className="h-4 w-4" />
              </button>
            </div>
            {filteredDrops.filter((d) => !d.claimed).map((drop) => {
              const typeIcon = { cash: DollarSign, gift: Gift, challenge: Zap }
              const TypeIcon = typeIcon[drop.type]
              const typeColor = { cash: "text-airpay-green", gift: "text-airpay-gold", challenge: "text-[oklch(0.7_0.2_30)]" }
              return (
                <button
                  key={drop.id}
                  onClick={() => {
                    setSelectedDrop(drop)
                    setShowList(false)
                  }}
                  className="flex w-full items-center gap-3 border-b border-border/50 p-3 text-left transition-colors hover:bg-secondary/50 last:border-0"
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-secondary ${typeColor[drop.type]}`}>
                    <TypeIcon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-foreground">{drop.clue.slice(0, 40)}...</p>
                    <p className="text-[10px] text-muted-foreground">by {drop.user.name} - {drop.expiresIn} left</p>
                  </div>
                  <span className={`text-sm font-bold ${typeColor[drop.type]}`}>${drop.amount}</span>
                </button>
              )
            })}
          </div>
        )}

        {/* Floating actions */}
        {!selectedDrop && !showHide && !showList && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowList(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-border bg-card py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary"
            >
              <Trophy className="h-4 w-4 text-airpay-gold" />
              {activeDrops.length} Drops Nearby
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            </button>
            <button
              onClick={() => setShowHide(true)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-airpay-green text-background shadow-lg shadow-airpay-green/30 transition-all hover:scale-105"
              aria-label="Hide money"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
