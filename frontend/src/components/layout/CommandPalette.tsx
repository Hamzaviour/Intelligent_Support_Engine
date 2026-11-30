"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import {
  Search, MessagesSquare, LayoutDashboard, Ticket, BookOpen, Users, Trophy, LineChart, Settings, Home,
  Moon, LogIn, LogOut, CornerDownLeft, type LucideIcon,
} from "lucide-react"
import { useAuth, isStaffUser, isTechLeadUser } from "@/lib/AuthContext"
import { useTheme } from "@/app/lib/ThemeContext"

interface Command {
  id: string
  label: string
  group: "Go to" | "Actions"
  icon: LucideIcon
  keywords?: string
  run: () => void
}

/** Ctrl/⌘+K anywhere opens it. Also opens on the custom "ise:command" window event. */
export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()
  const { toggleMode, mode } = useTheme()
  const isStaff = isStaffUser(user)
  const isLead = isTechLeadUser(user)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("ise:command", onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("ise:command", onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery("")
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => router.push(href)
    const list: Command[] = [
      { id: "home", label: "Home", group: "Go to", icon: Home, run: go("/") },
      { id: "chat", label: "Support chat", group: "Go to", icon: MessagesSquare, keywords: "customer conversation", run: go("/chat") },
    ]
    if (isStaff) {
      list.push(
        { id: "dash", label: "Dashboard", group: "Go to", icon: LayoutDashboard, keywords: "overview", run: go("/dashboard") },
        { id: "tickets", label: "Ticket queue", group: "Go to", icon: Ticket, keywords: "inbox sla", run: go("/tickets") },
        { id: "kb", label: "Knowledge hub", group: "Go to", icon: BookOpen, keywords: "articles docs rag", run: go("/knowledge") },
        { id: "crm", label: "Customers", group: "Go to", icon: Users, keywords: "crm directory", run: go("/customers") },
        { id: "team", label: "Team & CSAT", group: "Go to", icon: Trophy, keywords: "performance", run: go("/team") },
        { id: "metrics", label: "Analytics", group: "Go to", icon: LineChart, keywords: "metrics charts", run: go("/metrics") },
      )
      if (isLead) list.push({ id: "settings", label: "Engine settings", group: "Go to", icon: Settings, keywords: "admin config", run: go("/settings") })
    }
    list.push({ id: "mode", label: mode === "dark" ? "Switch to light mode" : "Switch to dark mode", group: "Actions", icon: Moon, keywords: "theme", run: toggleMode })
    if (isAuthenticated) {
      list.push({ id: "out", label: "Sign out", group: "Actions", icon: LogOut, keywords: "logout", run: () => { logout(); router.push("/login") } })
    } else {
      list.push({ id: "in", label: "Sign in", group: "Actions", icon: LogIn, run: go("/login") })
    }
    return list
  }, [router, isStaff, isLead, mode, toggleMode, isAuthenticated, logout])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => `${c.label} ${c.keywords ?? ""}`.toLowerCase().includes(q))
  }, [commands, query])

  useEffect(() => setCursor(0), [query])

  const exec = (c?: Command) => {
    if (!c) return
    setOpen(false)
    c.run()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)) }
    else if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)) }
    else if (e.key === "Enter") { e.preventDefault(); exec(filtered[cursor]) }
    else if (e.key === "Escape") setOpen(false)
  }

  let lastGroup = ""

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
        >
          <div className="absolute inset-0 bg-[#1e1a13]/40" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-xl border border-[var(--border-default)] bg-[var(--bg-card)] shadow-[var(--shadow-lg)] overflow-hidden"
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 px-4 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--text-muted)]" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a page or run an action…"
                className="flex-1 h-12 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus-visible:outline-none"
                aria-label="Search commands"
              />
              <kbd className="ise-kbd">esc</kbd>
            </div>
            <ul className="max-h-[340px] overflow-y-auto p-1.5" role="listbox">
              {filtered.length === 0 && (
                <li className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">Nothing matches &ldquo;{query}&rdquo;.</li>
              )}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null
                lastGroup = c.group
                const Icon = c.icon
                return (
                  <li key={c.id}>
                    {header && <div className="eyebrow px-3 pt-2.5 pb-1">{header}</div>}
                    <button
                      role="option"
                      aria-selected={i === cursor}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => exec(c)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors ${
                        i === cursor ? "bg-[var(--bg-hover)] text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden />
                      <span className="flex-1">{c.label}</span>
                      {i === cursor && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
