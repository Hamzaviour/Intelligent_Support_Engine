"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { AGENTS } from "@/lib/agents"
import { LogoMark } from "@/components/brand/Logo"

/*
  While the backend works, cycle through the agents in pipeline order so the
  customer sees the desk is busy on *their* message, not just "typing".
  Illustrative pacing; the real trace is in the staff inspector.
*/
export function TypingIndicator() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => Math.min(n + 1, AGENTS.length - 2)), 650)
    return () => clearInterval(t)
  }, [reduce])

  const agent = AGENTS[i]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className="flex gap-3 px-1 py-1.5"
      role="status"
      aria-live="polite"
    >
      <LogoMark size={32} spinning className="shrink-0 mt-0.5" title="ISE is working" />
      <div className="flex flex-col gap-1.5 min-w-0">
        <div className="h-5 overflow-hidden text-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={agent.id}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-1.5 text-[var(--text-muted)]"
            >
              <agent.icon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden />
              <span className="text-[var(--text-primary)] font-medium">{agent.name}</span>
              <span>· {agent.doing.toLowerCase()}…</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex gap-1" aria-hidden>
          {AGENTS.map((a, n) => (
            <span
              key={a.id}
              className={`h-1 w-4 rounded-full transition-colors duration-300 ${
                n < i ? "bg-[var(--text-muted)]" : n === i ? "bg-[var(--accent-primary)]" : "bg-[var(--border-default)]"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
