"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Check } from "lucide-react"
import { AGENTS } from "@/lib/agents"
import { LogoMark } from "@/components/brand/Logo"

/*
  A looping, scripted replay of one message going through the desk.
  Purely illustrative: no network. Timings are staged, not measured.
*/

const SCRIPT = [
  {
    customer: "My order #48213 arrived cracked. Can I get my money back?",
    trace: { intent: "refund", sentiment: "frustrated · 0.71", crm: "VIP Gold · 14 orders", knowledge: "Damaged-item policy §2" },
    reply: "Sorry about that, Alex. Order #48213 qualifies under our damaged-item policy, so I've issued a full refund of $86.40 to your Visa ending 4417. Expect it in 3–5 days. No need to send the item back.",
  },
  {
    customer: "The router keeps dropping wifi every evening since the update.",
    trace: { intent: "technical", sentiment: "annoyed · 0.48", crm: "Standard · 3 orders", knowledge: "Firmware 2.4 known issue" },
    reply: "That matches a known issue with firmware 2.4. Hold the reset button for 10 seconds, then pick channel 6 under Settings → Wireless. I've opened ticket T-1092 so the team can follow up if it comes back.",
  },
]

const STEP_MS = 420

export function DispatchDemo() {
  const reduce = useReducedMotion()
  const [round, setRound] = useState(0)
  const [step, setStep] = useState(reduce ? AGENTS.length + 1 : 0)

  const s = SCRIPT[round % SCRIPT.length]

  useEffect(() => {
    if (reduce) return
    const total = AGENTS.length + 1
    if (step <= total) {
      const t = setTimeout(() => setStep(step + 1), step === 0 ? 900 : STEP_MS)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => { setRound((r) => r + 1); setStep(0) }, 5200)
    return () => clearTimeout(t)
  }, [step, reduce])

  const replying = step > AGENTS.length
  const active = Math.min(step, AGENTS.length) - 1

  const detail = (id: string) => (s.trace as Record<string, string>)[id]

  return (
    <div className="theme-card rounded-xl overflow-hidden bg-[var(--bg-card)] shadow-[var(--shadow-lg)]">
      {/* title bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="font-mono text-[11px] text-[var(--text-muted)]">desk / live session</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">replay {String((round % SCRIPT.length) + 1).padStart(2, "0")}</span>
      </div>

      <div className="grid sm:grid-cols-[1fr_210px]">
        {/* conversation */}
        <div className="p-4 sm:p-5 flex flex-col gap-3 min-h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`c-${round}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="self-end max-w-[85%] rounded-lg rounded-tr-sm px-3.5 py-2.5 text-[13px] leading-relaxed text-[#fffaf3]"
              style={{ background: "var(--user-bubble)" }}
            >
              {s.customer}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-2.5 items-start">
            <LogoMark size={26} spinning={!replying && step > 0} />
            <div className="flex-1 min-w-0">
              {!replying ? (
                <div className="text-[12px] text-[var(--text-muted)] pt-1">
                  {step === 0 ? "Message received" : (
                    <span>
                      <span className="text-[var(--text-primary)] font-medium">{AGENTS[active]?.name}</span>{" "}
                      · {AGENTS[active]?.doing.toLowerCase()}…
                    </span>
                  )}
                </div>
              ) : (
                <motion.div
                  key={`r-${round}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg rounded-tl-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[13px] leading-relaxed text-[var(--text-primary)]"
                >
                  {s.reply}
                  <div className="mt-2 pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                    {["intent", "sentiment", "knowledge"].map((k) => (
                      <span key={k} className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                        {k}: {detail(k)?.split(" · ")[0]}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* agent ledger */}
        <ol className="border-t sm:border-t-0 sm:border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 grid grid-cols-2 sm:grid-cols-1">
          {AGENTS.map((a, i) => {
            const done = i < active || replying
            const now = i === active && !replying
            const Icon = a.icon
            return (
              <li
                key={a.id}
                className={`flex items-center gap-2 px-3.5 py-[5px] text-[12px] transition-colors ${
                  now ? "text-[var(--text-primary)] bg-[var(--bg-hover)]" : done ? "text-[var(--text-secondary)]" : "text-[var(--text-disabled)]"
                }`}
              >
                <span className="font-mono text-[10px] w-4 text-[var(--text-muted)]">{String(i + 1).padStart(2, "0")}</span>
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden />
                <span className="flex-1 truncate">{a.name}</span>
                {done ? (
                  <Check className="w-3 h-3 text-emerald-500" aria-label="done" />
                ) : now ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] pulse-ring" />
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
