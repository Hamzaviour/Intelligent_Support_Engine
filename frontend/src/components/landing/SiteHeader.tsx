"use client"

import Link from "next/link"
import { Moon, Sun, ArrowRight } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { useTheme } from "@/app/lib/ThemeContext"
import { useAuth, isStaffUser } from "@/lib/AuthContext"

export function SiteHeader() {
  const { mode, toggleMode } = useTheme()
  const { user } = useAuth()
  const isStaff = isStaffUser(user)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" aria-label="ISE home"><Logo size={30} /></Link>

        <nav className="hidden md:flex items-center gap-7 text-[13px] text-[var(--text-secondary)]">
          <a href="#how" className="hover:text-[var(--text-primary)] transition-colors">How it works</a>
          <a href="#agents" className="hover:text-[var(--text-primary)] transition-colors">The ten</a>
          <a href="#desk" className="hover:text-[var(--text-primary)] transition-colors">Human desk</a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleMode}
            aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            {mode === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link
            href={isStaff ? "/dashboard" : "/login"}
            className="hidden sm:inline-flex px-3 py-2 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {isStaff ? "Open desk" : "Sign in"}
          </Link>
          <Link
            href="/chat"
            className="gradient-btn inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-medium"
          >
            Try the chat <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </header>
  )
}
