"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Crown, Headset, ShieldCheck, Loader2, LogOut } from "lucide-react"
import { useAuth, isStaffUser } from "@/lib/AuthContext"
import { Logo, LogoMark } from "@/components/brand/Logo"
import { AGENTS } from "@/lib/agents"

const PRESETS = [
  { name: "Alex Morgan", email: "alex.morgan@example.com", role: "VIP Gold", label: "Customer", note: "VIP Gold tier", icon: Crown },
  { name: "Sarah Connor", email: "sarah.support@company.com", role: "Support Agent", label: "Support agent", note: "Works the queue", icon: Headset },
  { name: "David Tech", email: "david.admin@company.com", role: "System Admin", label: "Admin", note: "Tunes the engine", icon: ShieldCheck },
]

const field =
  "w-full h-11 px-3.5 rounded-md border border-[var(--border-default)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-2 focus:ring-[rgb(var(--accent-rgb)/0.18)] transition-colors"

export default function LoginPage() {
  const { login, user, logout } = useAuth()
  const router = useRouter()
  const [tab, setTab] = useState<"login" | "signup">("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState("")

  const finish = (u: { email: string; name: string; role: string }) => {
    const staff = isStaffUser({ user_id: "", email: u.email, name: u.name, role: u.role, tier: u.role })
    router.push(staff ? "/dashboard" : "/chat")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading("form")
    setError("")
    const creds = { email, password, name: tab === "signup" ? name : undefined, role: "VIP Gold" }
    const ok = await login(creds)
    setLoading(null)
    if (ok) finish({ email, name: name || email, role: "VIP Gold" })
    else setError("That didn't work. Check the email and password and try again.")
  }

  const handlePreset = async (p: (typeof PRESETS)[number]) => {
    setLoading(p.email)
    setError("")
    const ok = await login({ email: p.email, name: p.name, role: p.role })
    setLoading(null)
    if (ok) finish(p)
    else setError("Demo sign-in failed. Is the backend running?")
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-[1.1fr_1fr] bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* ───── Brand panel ───── */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#1b1813] text-[#f1ece0] p-12">
        <div className="absolute -right-[300px] -bottom-[300px] opacity-[0.05] pointer-events-none" aria-hidden>
          <LogoMark size={720} variant="line" />
        </div>
        <Link href="/" className="relative inline-flex items-center gap-2.5 w-fit">
          <LogoMark size={32} />
          <span className="font-display text-2xl tracking-[-0.03em]">ise</span>
        </Link>

        <div className="relative max-w-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#978e7b] mb-5">The desk, this morning</p>
          <blockquote className="font-display text-[2.1rem] leading-[1.15] tracking-[-0.02em]">
            &ldquo;Most tickets are closed before anyone on the team has finished their coffee. The hard ones arrive
            with the homework already done.&rdquo;
          </blockquote>
          <p className="mt-5 text-sm text-[#978e7b]">How the desk is meant to feel</p>
        </div>

        <ul className="relative flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-[#978e7b]">
          {AGENTS.map((a, i) => (
            <li key={a.id} className="flex items-center gap-1.5">
              <span className={i === 0 ? "text-[#e05a30]" : ""}>{String(i + 1).padStart(2, "0")}</span>
              {a.name}
            </li>
          ))}
        </ul>
      </aside>

      {/* ───── Form panel ───── */}
      <main className="flex flex-col min-h-screen">
        <div className="flex items-center justify-between px-6 sm:px-10 h-16">
          <Link href="/" className="lg:hidden"><Logo size={28} descriptor={false} /></Link>
          <Link href="/chat" className="ml-auto inline-flex items-center gap-1.5 text-[13px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to support chat
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 sm:px-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[400px]"
          >
            <h1 className="font-display text-[2.2rem] tracking-[-0.03em] leading-tight">
              {tab === "login" ? "Welcome back." : "Open an account."}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {tab === "login" ? "Sign in to pick up your conversations, or step behind the desk." : "Your history and tickets follow you across sessions."}
            </p>

            {user && (
              <div className="mt-6 flex items-center justify-between gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13px]">
                <span className="text-[var(--text-secondary)] truncate">
                  Signed in as <span className="text-[var(--text-primary)] font-medium">{user.name}</span>
                </span>
                <button onClick={logout} className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-rose-500 transition-colors shrink-0">
                  <LogOut className="w-3.5 h-3.5" /> Sign out
                </button>
              </div>
            )}

            {/* demo presets */}
            <div className="mt-8">
              <p className="eyebrow mb-2.5">Demo accounts · one click</p>
              <div className="grid grid-cols-3 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.email}
                    type="button"
                    disabled={!!loading}
                    onClick={() => handlePreset(p)}
                    className="group relative rounded-md border border-[var(--border-default)] bg-[var(--bg-card)] p-3 text-left hover:border-[var(--accent-primary)] disabled:opacity-60 transition-colors"
                  >
                    {loading === p.email ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[var(--accent-primary)]" />
                    ) : (
                      <p.icon className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] transition-colors" />
                    )}
                    <span className="block mt-2 text-[13px] font-medium leading-tight">{p.label}</span>
                    <span className="block mt-0.5 text-[11px] text-[var(--text-muted)] leading-snug">{p.note}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="my-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="text-[11px] text-[var(--text-muted)]">or with email</span>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence initial={false}>
                {tab === "signup" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                    <label htmlFor="name" className="block text-[13px] font-medium mb-1.5">Full name</label>
                    <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" required className={field} />
                  </motion.div>
                )}
              </AnimatePresence>
              <div>
                <label htmlFor="email" className="block text-[13px] font-medium mb-1.5">Email</label>
                <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required className={field} />
              </div>
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <label htmlFor="password" className="text-[13px] font-medium">Password</label>
                </div>
                <input id="password" type="password" autoComplete={tab === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" required className={field} />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-rose-500">{error}</p>
              )}

              <button
                type="submit"
                disabled={!!loading}
                className="gradient-btn w-full h-11 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading === "form" ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {tab === "login" ? "Sign in" : "Create account"}
                {loading !== "form" && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="mt-6 text-center text-[13px] text-[var(--text-muted)]">
              {tab === "login" ? "New here? " : "Already have an account? "}
              <button
                onClick={() => { setTab(tab === "login" ? "signup" : "login"); setError("") }}
                className="text-[var(--accent-primary)] font-medium hover:underline underline-offset-4"
              >
                {tab === "login" ? "Create an account" : "Sign in instead"}
              </button>
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
