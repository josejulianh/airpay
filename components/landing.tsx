"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import {
  DollarSign,
  ArrowRight,
  Sparkles,
  HandCoins,
  Shield,
  TrendingUp,
  Eye,
  EyeOff,
  Check,
  Lock,
  Users,
  Zap,
  Crown,
  Star,
  MapPin,
  ChevronDown,
  X,
} from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Animated counter                                                   */
/* ------------------------------------------------------------------ */
function useCountUp(end: number, duration = 2000) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const startTime = Date.now()
          const tick = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setValue(Math.floor(eased * end))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return { value, ref }
}

/* ------------------------------------------------------------------ */
/*  Marquee ticker                                                     */
/* ------------------------------------------------------------------ */
function Ticker() {
  const items = [
    "+$342 to @sofia", "Hidden $50 found!", "+$25 pay received",
    "@marcus earned $1.2k", "Loan funded 100%", "+$100 challenge won",
    "$75 gift claimed", "+$500 to @luna", "Trust score: 98",
  ]
  return (
    <div className="relative overflow-hidden border-y border-border/50 bg-card/30 py-2.5">
      <div className="flex animate-[scroll_30s_linear_infinite] gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-airpay-green" />
            {item}
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Registration form - brutal version                                 */
/* ------------------------------------------------------------------ */
function RegisterForm({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<"signup" | "verify" | "username">("signup")
  const [showPw, setShowPw] = useState(false)
  const [formData, setFormData] = useState({
    email: "", password: "", name: "", username: "", code: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  function validate() {
    const e: Record<string, string> = {}
    if (step === "signup") {
      if (!formData.name.trim()) e.name = "Name is required"
      if (!formData.email.includes("@")) e.email = "Valid email required"
      if (formData.password.length < 8) e.password = "Min 8 characters"
    }
    if (step === "verify" && formData.code.length !== 6) e.code = "Enter the 6-digit code"
    if (step === "username") {
      if (formData.username.length < 3) e.username = "Min 3 characters"
      if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) e.username = "Letters, numbers & underscores only"
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleNext() {
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (step === "signup") setStep("verify")
      else if (step === "verify") setStep("username")
      else onComplete()
    }, 800)
  }

  const inputCls =
    "w-full rounded-2xl border border-border/50 bg-secondary/50 px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-airpay-green/60 focus:border-airpay-green/30 transition-all backdrop-blur-sm"

  return (
    <div className="mx-auto w-full max-w-sm">
      {/* Progress */}
      <div className="mb-8 flex items-center gap-3">
        {["signup", "verify", "username"].map((s, i) => {
          const steps = ["signup", "verify", "username"]
          const current = steps.indexOf(step)
          const isCurrent = step === s
          const isDone = current > i
          return (
            <div key={s} className="flex flex-1 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-all duration-300 ${
                  isCurrent
                    ? "animate-glow-breathe bg-airpay-green text-primary-foreground"
                    : isDone
                      ? "bg-airpay-green/20 text-airpay-green"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              {i < 2 && (
                <div className={`hidden h-0.5 flex-1 rounded-full sm:block transition-all duration-500 ${isDone ? "bg-airpay-green/40" : "bg-border"}`} />
              )}
            </div>
          )
        })}
      </div>

      {step === "signup" && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">Join the revolution</h3>
            <p className="mt-1 text-sm text-muted-foreground">Your content is worth real money. Prove it.</p>
          </div>
          <div>
            <label htmlFor="name" className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
            <input id="name" type="text" placeholder="Your name" value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputCls} />
            {errors.name && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Email</label>
            <input id="email" type="email" placeholder="you@email.com" value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputCls} />
            {errors.email && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Password</label>
            <div className="relative">
              <input id="password" type={showPw ? "text" : "password"} placeholder="Min 8 characters" value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })} className={inputCls} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showPw ? "Hide password" : "Show password"}>
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.password}</p>}
            <div className="mt-3 flex gap-1.5">
              {[1, 2, 3, 4].map((lvl) => (
                <div key={lvl} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  formData.password.length >= lvl * 3
                    ? formData.password.length >= 12 ? "bg-airpay-green shadow-[0_0_8px_oklch(0.87_0.27_140/0.5)]"
                      : formData.password.length >= 8 ? "bg-airpay-gold" : "bg-destructive"
                    : "bg-border"
                }`} />
              ))}
            </div>
          </div>
        </div>
      )}

      {step === "verify" && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">Verify yourself</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {"Code sent to "}<span className="font-semibold text-airpay-green">{formData.email}</span>
            </p>
          </div>
          <div>
            <label htmlFor="code" className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">6-Digit Code</label>
            <input id="code" type="text" inputMode="numeric" maxLength={6} placeholder="000000" value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value.replace(/\D/g, "").slice(0, 6) })}
              className={`${inputCls} text-center text-3xl font-mono tracking-[0.6em]`} />
            {errors.code && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.code}</p>}
          </div>
          <p className="text-center text-xs text-muted-foreground">
            {"No code? "}<button className="font-bold text-airpay-green hover:underline">Resend</button>
          </p>
        </div>
      )}

      {step === "username" && (
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight text-foreground">Claim your tag</h3>
            <p className="mt-1 text-sm text-muted-foreground">This is how the world finds and pays you</p>
          </div>
          <div>
            <label htmlFor="username" className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Username</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-airpay-green">@</span>
              <input id="username" type="text" placeholder="yourname" value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "") })}
                className={`${inputCls} pl-10`} />
            </div>
            {errors.username && <p className="mt-1.5 text-xs font-medium text-destructive">{errors.username}</p>}
            {formData.username.length >= 3 && !errors.username && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-airpay-green neon-glow">
                <Check className="h-3.5 w-3.5" />{"@" + formData.username + " is yours"}
              </p>
            )}
          </div>
        </div>
      )}

      <button onClick={handleNext} disabled={loading}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-airpay-green py-4 text-sm font-black uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[0_0_30px_oklch(0.87_0.27_140/0.4)] disabled:opacity-60">
        {loading ? (
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
        ) : (
          <>{step === "username" ? "LFG" : "Continue"}<ArrowRight className="h-4 w-4" /></>
        )}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Feature card                                                       */
/* ------------------------------------------------------------------ */
function FeatureCard({
  icon: Icon, title, description, accent, index,
}: {
  icon: React.ElementType; title: string; description: string; accent: "green" | "gold" | "hot"; index: number
}) {
  const colors = {
    green: { bg: "bg-airpay-green/10", text: "text-airpay-green", glow: "group-hover:shadow-[0_0_30px_oklch(0.87_0.27_140/0.15)]" },
    gold: { bg: "bg-airpay-gold/10", text: "text-airpay-gold", glow: "group-hover:shadow-[0_0_30px_oklch(0.75_0.2_55/0.15)]" },
    hot: { bg: "bg-airpay-hot/10", text: "text-airpay-hot", glow: "group-hover:shadow-[0_0_30px_oklch(0.7_0.25_30/0.15)]" },
  }
  const c = colors[accent]
  return (
    <div className={`group relative overflow-hidden rounded-3xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm transition-all duration-500 hover:border-border hover:bg-card ${c.glow}`}>
      <span className="absolute -right-2 -top-2 font-mono text-[80px] font-black leading-none text-border/20">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${c.bg}`}>
        <Icon className={`h-7 w-7 ${c.text}`} />
      </div>
      <h3 className="relative mt-5 text-lg font-black uppercase tracking-tight text-foreground">{title}</h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */
function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { value: count, ref } = useCountUp(value)
  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span className="font-mono text-3xl font-black text-foreground sm:text-5xl">
        {count.toLocaleString()}<span className="text-airpay-green">{suffix}</span>
      </span>
      <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Testimonial                                                        */
/* ------------------------------------------------------------------ */
function TestimonialCard({ quote, name, handle, earned, avatar }: {
  quote: string; name: string; handle: string; earned: string; avatar: string
}) {
  return (
    <div className="flex shrink-0 flex-col gap-4 rounded-3xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm sm:w-80">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} className="h-4 w-4 fill-airpay-gold text-airpay-gold" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{`"${quote}"`}</p>
      <div className="flex items-center gap-3">
        <Image src={avatar} alt={name} width={44} height={44} className="rounded-xl" />
        <div className="flex-1">
          <p className="text-sm font-bold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{handle}</p>
        </div>
        <span className="rounded-lg bg-airpay-green/15 px-2.5 py-1 font-mono text-xs font-bold text-airpay-green">{earned}</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Landing                                                       */
/* ------------------------------------------------------------------ */
export function Landing({ onEnterApp }: { onEnterApp: () => void }) {
  const [showRegister, setShowRegister] = useState(false)

  return (
    <div className="min-h-dvh bg-background">
      {/* ---- Navbar ---- */}
      <header className="sticky top-0 z-40 border-b border-border/30 bg-background/60 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-airpay-green animate-glow-breathe">
              <DollarSign className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-black uppercase tracking-tight text-foreground">AirPay</span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            {["Features", "How", "Creators"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                className="text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={onEnterApp}
              className="text-xs font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground">
              Log in
            </button>
            <button onClick={() => setShowRegister(true)}
              className="rounded-xl bg-airpay-green px-5 py-2.5 text-xs font-black uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[0_0_25px_oklch(0.87_0.27_140/0.4)]">
              Get In
            </button>
          </div>
        </div>
      </header>

      {/* ---- Registration Modal ---- */}
      {showRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xl p-4">
          <div className="grain-overlay relative w-full max-w-md overflow-hidden rounded-3xl border border-border/50 bg-card/90 p-8 shadow-2xl backdrop-blur-xl">
            <button onClick={() => setShowRegister(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close">
              <X className="h-4 w-4" />
            </button>
            <div className="mb-8 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-airpay-green">
                <DollarSign className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-black uppercase tracking-tight text-foreground">AirPay</span>
            </div>
            <RegisterForm onComplete={onEnterApp} />
          </div>
        </div>
      )}

      {/* ---- Hero ---- */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="pointer-events-none absolute -top-60 left-1/2 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-airpay-green/5 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-airpay-gold/5 blur-[100px]" />

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:flex-row lg:gap-20 lg:pt-32">
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge */}
            <div className="mb-8 flex items-center gap-2.5 rounded-full border border-airpay-green/20 bg-airpay-green/5 px-4 py-2 backdrop-blur-sm">
              <div className="h-2 w-2 animate-pulse rounded-full bg-airpay-green shadow-[0_0_8px_oklch(0.87_0.27_140/0.6)]" />
              <span className="text-xs font-bold uppercase tracking-widest text-airpay-green">
                Live now
              </span>
            </div>

            <h1 className="max-w-xl text-balance text-5xl font-black uppercase leading-[0.95] tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
              Where{" "}
              <span className="neon-glow text-airpay-green">Money</span>
              <br />
              is the{" "}
              <span className="neon-glow-gold text-airpay-gold">Language</span>
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Forget likes. Forget followers. The first social network where every interaction has{" "}
              <span className="font-bold text-foreground">real value</span>. Pay creators directly. Hide money in posts. Lend to your community.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button onClick={() => setShowRegister(true)}
                className="group flex items-center justify-center gap-3 rounded-2xl bg-airpay-green px-8 py-4 text-sm font-black uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[0_0_40px_oklch(0.87_0.27_140/0.4)] hover:scale-[1.02]">
                Start earning
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={onEnterApp}
                className="flex items-center justify-center gap-2 rounded-2xl border border-border/50 bg-card/50 px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground backdrop-blur-sm transition-all hover:bg-card hover:border-border">
                Explore app
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg"].map((src, i) => (
                  <Image key={i} src={src} alt="" width={32} height={32} className="rounded-full border-2 border-background" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="font-bold text-foreground">250k+</span>{" creators already earning"}
              </p>
            </div>
          </div>

          {/* Hero phone mockup */}
          <div className="relative flex-1 flex justify-center">
            <div className="animate-float relative w-full max-w-[320px]">
              {/* Glow behind phone */}
              <div className="absolute inset-0 -m-8 rounded-[40px] bg-airpay-green/10 blur-3xl" />

              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[32px] border-2 border-border/50 bg-card shadow-2xl">
                <Image src="/images/hero-phone.jpg" alt="AirPay app interface preview" fill priority className="object-cover" sizes="320px" />
                {/* Glassy overlay stats */}
                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="card-glass-heavy rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-airpay-green/20">
                          <TrendingUp className="h-5 w-5 text-airpay-green" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{"Today's earnings"}</p>
                          <p className="font-mono text-xl font-black text-foreground">$342.50</p>
                        </div>
                      </div>
                      <span className="rounded-lg bg-airpay-green/15 px-2 py-1 font-mono text-xs font-bold text-airpay-green">+24%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating notification cards */}
              <div className="absolute -left-12 top-20 animate-float card-glass rounded-2xl p-3 shadow-xl" style={{ animationDelay: "1s" }}>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-airpay-green/20">
                    <DollarSign className="h-4 w-4 text-airpay-green" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-foreground">Pay received</p>
                    <p className="font-mono text-xs font-bold text-airpay-green">+$25.00</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-8 top-48 animate-float card-glass rounded-2xl p-3 shadow-xl" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-airpay-gold/20">
                    <Sparkles className="h-4 w-4 text-airpay-gold" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-foreground">Hidden money!</p>
                    <p className="font-mono text-xs font-bold text-airpay-gold">$50 found</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pb-8">
          <a href="#features" className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground" aria-label="Scroll to features">
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* ---- Live ticker ---- */}
      <Ticker />

      {/* ---- Stats bar ---- */}
      <section className="border-b border-border/30 bg-card/20">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 py-16 sm:grid-cols-4 sm:px-6">
          <StatItem value={250} suffix="K+" label="Users" />
          <StatItem value={12} suffix="M+" label="Paid Out" />
          <StatItem value={45} suffix="K" label="Creators" />
          <StatItem value={98} suffix="%" label="Trust Avg" />
        </div>
      </section>

      {/* ---- Features ---- */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-airpay-green">{"//"} Features</span>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-balance text-foreground sm:text-5xl">
            Built different.<br />
            <span className="text-muted-foreground">No cap.</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            We killed vanity metrics and replaced them with real money. Every feature puts cash in creators' pockets.
          </p>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard index={0} icon={DollarSign} title="Pay > Like" accent="green"
            description="Tap Pay instead of Like. Show love with real money. Creators eat, supporters invest in content they believe in." />
          <FeatureCard index={1} icon={Sparkles} title="Hidden Money" accent="gold"
            description="Creators hide cash inside posts like easter eggs. Find it, keep it. Engagement has never been this rewarding." />
          <FeatureCard index={2} icon={Lock} title="Premium Content" accent="green"
            description="Lock your best work. Fans unlock with one tap. No subscriptions, no middleman, no BS." />
          <FeatureCard index={3} icon={HandCoins} title="P2P Lending" accent="gold"
            description="Borrow from your community. Lend to creators you trust. Social proof meets financial empowerment." />
          <FeatureCard index={4} icon={Shield} title="Trust Score" accent="green"
            description="Your reputation IS your credit score. Higher trust = better rates, more visibility, real clout." />
          <FeatureCard index={5} icon={MapPin} title="Money Map" accent="hot"
            description="Hide cash on the map. Find drops near you. Real-world treasure hunting with real money." />
        </div>
      </section>

      {/* ---- How it Works ---- */}
      <section id="how" className="relative overflow-hidden border-y border-border/30 bg-card/10">
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-airpay-green/3 blur-[120px]" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-airpay-green">{"//"} How it works</span>
            <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-balance text-foreground sm:text-5xl">
              Three steps.<br />
              <span className="text-muted-foreground">Zero excuses.</span>
            </h2>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {[
              { step: "01", title: "Sign up", desc: "30 seconds. Pick your handle. Load your wallet. You're in.", icon: Users, color: "text-airpay-green" },
              { step: "02", title: "Post & monetize", desc: "Pay buttons. Hidden money. Premium locks. Every post is a money printer.", icon: Zap, color: "text-airpay-gold" },
              { step: "03", title: "Stack & grow", desc: "Watch earnings stack. Cash out anytime. Build your empire.", icon: TrendingUp, color: "text-airpay-green" },
            ].map((item) => (
              <div key={item.step} className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/60 p-8 backdrop-blur-sm transition-all hover:border-border">
                <span className="font-mono text-7xl font-black text-airpay-green/10 transition-colors group-hover:text-airpay-green/20">{item.step}</span>
                <div className={`mt-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary ${item.color}`}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-black uppercase tracking-tight text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Social Proof ---- */}
      <section id="creators" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-airpay-green">{"//"} Creators</span>
          <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-balance text-foreground sm:text-5xl">
            Real people.<br />
            <span className="text-muted-foreground">Real money.</span>
          </h2>
        </div>
        <div className="mt-16 flex gap-4 overflow-x-auto pb-4 scrollbar-hide sm:grid sm:grid-cols-3 sm:overflow-visible">
          <TestimonialCard
            quote="I made more in my first week on AirPay than 3 months of ad revenue on other platforms. The Pay button is a game changer."
            name="Sofia Chen" handle="@sofiac" earned="$34.2k" avatar="/images/avatar-1.jpg" />
          <TestimonialCard
            quote="Hidden money is genius. My engagement tripled because followers actually explore every part of my posts now."
            name="Marcus Johnson" handle="@marcusj" earned="$8.9k" avatar="/images/avatar-2.jpg" />
          <TestimonialCard
            quote="P2P lending let me fund my cooking course from my own community. Trust scores make it feel safe and real."
            name="Luna Reyes" handle="@lunarey" earned="$21.5k" avatar="/images/avatar-3.jpg" />
        </div>
      </section>

      {/* ---- CTA ---- */}
      <section className="relative overflow-hidden border-t border-border/30">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-airpay-green/5 to-transparent" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-24 text-center sm:px-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-airpay-green/15 animate-glow-breathe">
            <DollarSign className="h-10 w-10 text-airpay-green" />
          </div>
          <h2 className="text-4xl font-black uppercase tracking-tight text-balance text-foreground sm:text-5xl">
            Your content is<br />
            <span className="neon-glow text-airpay-green">worth money.</span>
          </h2>
          <p className="max-w-md text-base text-muted-foreground">
            250,000+ creators already earning. Your next post could be the one that pays rent.
          </p>
          <button onClick={() => setShowRegister(true)}
            className="group flex items-center gap-3 rounded-2xl bg-airpay-green px-12 py-5 text-sm font-black uppercase tracking-wider text-primary-foreground transition-all hover:shadow-[0_0_50px_oklch(0.87_0.27_140/0.4)] hover:scale-[1.02]">
            Get started free
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="border-t border-border/30 bg-card/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-airpay-green">
              <DollarSign className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-black uppercase tracking-tight text-foreground">AirPay</span>
          </div>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Support", "Blog"].map((item) => (
              <a key={item} href="#" className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">{item}</a>
            ))}
          </div>
          <p className="font-mono text-xs text-muted-foreground">2026 AirPay</p>
        </div>
      </footer>
    </div>
  )
}
