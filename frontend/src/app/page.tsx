"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Hand, Radar, ScrollText } from "lucide-react"
import { SiteHeader } from "@/components/landing/SiteHeader"
import { DispatchDemo } from "@/components/landing/DispatchDemo"
import { Logo, LogoMark } from "@/components/brand/Logo"
import { AGENTS, STAGES } from "@/lib/agents"

const rise = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
}

const FACTS = [
  { k: "10", v: "agents read every message" },
  { k: "4", v: "stages, read to reply" },
  { k: "1", v: "click to reach a human" },
  { k: "0", v: "black boxes: every step is inspectable" },
]

const DESK = [
  { icon: Radar, title: "See the reasoning", body: "The inspector shows which agents fired, the intent they settled on, the sentiment score and the articles they cited. No black box." },
  { icon: Hand, title: "Take over in one click", body: "When frustration crosses your threshold the escalation agent pages the desk. Your team picks up the thread with full context." },
  { icon: ScrollText, title: "Tickets that write themselves", body: "Every unresolved case lands in the queue with a summary, SLA clock, customer tier and the transcript already attached." },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      <SiteHeader />

      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        <div className="ise-ruled absolute inset-0 pointer-events-none" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-14 sm:pt-20 pb-16 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
          <div>
            <motion.p {...rise} className="eyebrow mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
              Intelligent Support Engine
            </motion.p>
            <motion.h1
              {...rise}
              transition={{ ...rise.transition, delay: 0.05 }}
              className="font-display text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem] tracking-[-0.035em]"
            >
              Ten agents on every ticket.{" "}
              <span className="italic text-[var(--accent-primary)]" style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1" }}>
                A human
              </span>{" "}
              one click away.
            </motion.h1>
            <motion.p
              {...rise}
              transition={{ ...rise.transition, delay: 0.1 }}
              className="mt-6 text-[17px] leading-relaxed text-[var(--text-secondary)] max-w-xl"
            >
              ISE reads each customer message the way a good support desk would: it checks the mood, pulls the
              account, looks up the policy, then answers in your voice. When it shouldn&apos;t answer, it hands over.
            </motion.p>
            <motion.div {...rise} transition={{ ...rise.transition, delay: 0.15 }} className="mt-8 flex flex-wrap gap-3">
              <Link href="/chat" className="gradient-btn inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium">
                Talk to the desk <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium border border-[var(--border-default)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] transition-colors"
              >
                Staff sign-in
              </Link>
            </motion.div>
            <motion.p {...rise} transition={{ ...rise.transition, delay: 0.2 }} className="mt-5 font-mono text-[11px] text-[var(--text-muted)]">
              FastAPI · LangGraph · Qdrant · streamed over SSE
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <DispatchDemo />
          </motion.div>
        </div>

        {/* fact strip */}
        <div className="relative border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <dl className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4">
            {FACTS.map((f, i) => (
              <div
                key={f.v}
                className={`py-6 px-2 sm:px-6 flex items-baseline gap-3 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} md:border-l border-[var(--border-subtle)] ${i === 0 ? "md:border-l-0" : ""}`}
              >
                <dt className="font-display text-4xl tracking-tight text-[var(--accent-primary)]">{f.k}</dt>
                <dd className="text-[13px] text-[var(--text-secondary)] leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section id="how" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 scroll-mt-16">
        <motion.div {...rise} className="max-w-2xl">
          <p className="eyebrow mb-3">How a message moves</p>
          <h2 className="font-display text-3xl sm:text-[2.6rem] leading-[1.08] tracking-[-0.025em]">
            One message, four stages, about two seconds.
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
            The agents run as a LangGraph pipeline. Reading happens in parallel, context loads before anything is
            decided, and the reply is written last, with everything the others found.
          </p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-4 border-t border-[var(--border-default)]">
          {STAGES.map((stage, si) => (
            <motion.div
              key={stage}
              {...rise}
              transition={{ ...rise.transition, delay: si * 0.06 }}
              className={`pt-6 pb-8 md:pr-6 ${si ? "md:pl-6 md:border-l border-[var(--border-subtle)]" : ""} border-b md:border-b-0 border-[var(--border-subtle)]`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">0{si + 1}</span>
                {si < 3 && <ArrowRight className="hidden md:block w-3.5 h-3.5 text-[var(--text-disabled)]" />}
              </div>
              <h3 className="mt-2 font-display text-2xl">{stage}</h3>
              <ul className="mt-4 space-y-2.5">
                {AGENTS.filter((a) => a.stage === si).map((a) => (
                  <li key={a.id} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                    <a.icon className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden />
                    {a.name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ───────── The ten ───────── */}
      <section id="agents" className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28">
          <motion.div {...rise} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow mb-3">The ten</p>
              <h2 className="font-display text-3xl sm:text-[2.6rem] leading-[1.08] tracking-[-0.025em]">
                Each agent does one job, and does it every time.
              </h2>
            </div>
            <LogoMark size={64} variant="line" className="text-[var(--text-disabled)] hidden md:block" />
          </motion.div>

          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--border-subtle)] border border-[var(--border-subtle)] rounded-lg overflow-hidden">
            {AGENTS.map((a, i) => (
              <motion.li
                key={a.id}
                {...rise}
                transition={{ ...rise.transition, delay: (i % 5) * 0.04 }}
                className="group bg-[var(--bg-card)] p-5 flex flex-col gap-3 hover:bg-[var(--bg-base)] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <a.icon className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors" aria-hidden />
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-lg leading-tight">{a.name}</h3>
                <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">{a.role}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Desk ───────── */}
      <section id="desk" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 scroll-mt-16">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <motion.div {...rise} className="lg:sticky lg:top-28">
            <p className="eyebrow mb-3">For the people behind it</p>
            <h2 className="font-display text-3xl sm:text-[2.6rem] leading-[1.08] tracking-[-0.025em]">
              The agents work the queue. Your team runs the desk.
            </h2>
            <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
              Staff get a dashboard built for triage: live tickets, a knowledge hub the agents read from, customer
              history, team CSAT and the dials that tune how eager the engine is to escalate.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:gap-2.5 transition-all"
            >
              Open the staff desk <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="space-y-4">
            {DESK.map((d, i) => (
              <motion.div
                key={d.title}
                {...rise}
                transition={{ ...rise.transition, delay: i * 0.06 }}
                className="theme-card rounded-lg p-6 flex gap-5"
              >
                <div className="w-10 h-10 shrink-0 rounded-md bg-[var(--bg-elevated)] flex items-center justify-center">
                  <d.icon className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-xl">{d.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{d.body}</p>
                </div>
              </motion.div>
            ))}

            {/* escalation slip */}
            <motion.div {...rise} className="rounded-lg border border-dashed border-[var(--border-strong)] p-5 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]">
              <div className="flex items-center justify-between text-[var(--text-muted)] mb-2">
                <span>ESCALATION · T-1104</span>
                <span className="text-rose-500">sentiment 0.86</span>
              </div>
              <p><span className="text-[var(--text-muted)]">customer</span>  Jordan Ellis · VIP Gold</p>
              <p><span className="text-[var(--text-muted)]">intent  </span>  complaint → billing</p>
              <p><span className="text-[var(--text-muted)]">reason  </span>  charged twice, second contact today</p>
              <p className="mt-2 text-[var(--accent-primary)]">→ paged Sarah C. · picked up in 41s</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-24 text-center">
          <motion.div {...rise}>
            <LogoMark size={48} className="mx-auto" />
            <h2 className="mt-6 font-display text-3xl sm:text-5xl tracking-[-0.03em] max-w-3xl mx-auto leading-[1.05]">
              Send it a hard one.
            </h2>
            <p className="mt-4 text-[var(--text-secondary)] max-w-lg mx-auto">
              Ask for a refund, report a broken device, or complain about a double charge. Watch who picks it up.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/chat" className="gradient-btn inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium">
                Open the support chat <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size={24} descriptor={false} />
          <p className="font-mono text-[11px] text-[var(--text-muted)]">© 2026 Intelligent Support Engine</p>
          <div className="flex gap-5 text-[13px] text-[var(--text-muted)]">
            <Link href="/chat" className="hover:text-[var(--text-primary)]">Chat</Link>
            <Link href="/login" className="hover:text-[var(--text-primary)]">Sign in</Link>
            <Link href="/dashboard" className="hover:text-[var(--text-primary)]">Desk</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
