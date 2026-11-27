"use client"

import React, { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth, isStaffUser } from "@/lib/AuthContext"
import { useTheme, ColorTheme } from "@/app/lib/ThemeContext"
import { Logo } from "@/components/brand/Logo"
import { Search, MessagesSquare, LayoutDashboard, Ticket, BookOpen, Users, Trophy, LineChart, type LucideIcon } from "lucide-react"

const NAV_ICONS: Record<string, LucideIcon> = {
  "/chat": MessagesSquare, "/dashboard": LayoutDashboard, "/tickets": Ticket, "/knowledge": BookOpen,
  "/customers": Users, "/team": Trophy, "/metrics": LineChart,
}

interface NavbarProps {
  hideMiddleNav?: boolean
}

export function Navbar({ hideMiddleNav = false }: NavbarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout, isAuthenticated } = useAuth()
  const { mode, theme, toggleMode, setTheme } = useTheme()
  const [showThemePicker, setShowThemePicker] = useState(false)
  const [showUserDropdown, setShowUserDropdown] = useState(false)

  const isStaff = isStaffUser(user)
  const isStaffRoute = pathname === "/dashboard" || pathname === "/tickets" || pathname === "/metrics"

  const navLinks = [
    { href: "/chat", label: "Chat" },
    ...(isStaff
      ? [
          { href: "/dashboard", label: "Dashboard" },
          { href: "/tickets", label: "Tickets" },
          { href: "/knowledge", label: "Knowledge" },
          { href: "/customers", label: "Customers" },
          { href: "/team", label: "Team" },
          { href: "/metrics", label: "Metrics" },
        ]
      : []),
  ]

  const showNav = !hideMiddleNav && !isStaffRoute

  const themes: { id: ColorTheme; name: string; color: string }[] = [
    { id: "signal", name: "Signal", color: "#c63f15" },
    { id: "harbor", name: "Harbor", color: "#1d6b66" },
    { id: "ochre", name: "Ochre", color: "#8f6410" },
    { id: "ink", name: "Ink", color: "#2c4a7a" },
  ]

  return (
    <header className="flex items-center justify-between px-5 py-3 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] shadow-sm z-30 relative sticky top-0">
      {/* Left: Brand logo & Live status */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="ISE home">
          <Logo size={30} descriptor={false} />
          <span className="hidden 2xl:flex whitespace-nowrap items-center gap-1.5 pl-3 border-l border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-ring" />
            10 agents on shift
          </span>
        </Link>

        {/* Navigation Tabs (Only rendered when sidebar is NOT active) */}
        {showNav && (
          <nav className="hidden lg:flex items-center gap-0.5 ml-2 pl-3 border-l border-[var(--border-subtle)]">
            {navLinks.map(link => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[var(--bg-hover)] text-[var(--text-primary)] shadow-xs font-bold border border-[var(--border-default)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]/50"
                  }`}
                >
                  {(() => { const I = NAV_ICONS[link.href]; return I ? <I className="w-3.5 h-3.5" aria-hidden /> : null })()}
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </nav>
        )}
      </div>

      {/* Right Toolbar: Theme + Auth controls */}
      <div className="flex items-center gap-2.5">
        {/* Command palette trigger */}
        <button
          onClick={() => window.dispatchEvent(new Event("ise:command"))}
          className="hidden md:flex whitespace-nowrap items-center gap-2 h-9 pl-3 pr-2 rounded-md border border-[var(--border-default)] bg-[var(--bg-base)] text-xs text-[var(--text-muted)] hover:border-[var(--border-strong)] transition-colors"
          aria-label="Open command menu"
        >
          <Search className="w-3.5 h-3.5" aria-hidden />
          <span className="hidden xl:inline mr-4">Jump to…</span>
          <kbd className="ise-kbd whitespace-nowrap">Ctrl K</kbd>
        </button>

        {/* Theme Color Selector */}
        <div className="relative">
          <button
            onClick={() => setShowThemePicker(!showThemePicker)}
            className="p-2 rounded-md theme-card hover:bg-[var(--bg-hover)] transition-colors text-[var(--text-secondary)] border border-[var(--border-default)]"
            title="Change Theme Palette"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </button>

          {showThemePicker && (
            <div className="absolute right-0 mt-2 w-48 p-2 rounded-lg theme-card shadow-lg z-50 flex flex-col gap-1 border border-[var(--border-default)] bg-[var(--bg-surface)]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] px-2 py-1">
                Select Accent Palette
              </span>
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTheme(t.id)
                    setShowThemePicker(false)
                  }}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    theme === t.id ? "bg-[var(--bg-hover)] text-[var(--text-primary)] font-bold" : "hover:bg-[var(--bg-hover)] text-[var(--text-secondary)]"
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full shadow-xs" style={{ backgroundColor: t.color }} />
                  {t.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Light / Dark Mode Switcher */}
        <button
          onClick={toggleMode}
          className="p-2 rounded-md theme-card hover:bg-[var(--bg-hover)] transition-colors text-[var(--text-secondary)] border border-[var(--border-default)]"
          title={`Switch to ${mode === "dark" ? "Bright (Light)" : "Dark"} Mode`}
        >
          {mode === "dark" ? (
            <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        {/* User Auth Controls (Avatar / Login / Logout) */}
        {isAuthenticated && user ? (
          <div className="relative">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-md theme-card border border-[var(--border-default)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-[var(--accent-primary)] text-[#fffaf3] font-semibold text-xs flex items-center justify-center shadow-xs">
                {user.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-xs font-bold text-[var(--text-primary)] hidden xl:inline whitespace-nowrap">{user.name}</span>
              <svg className="w-3.5 h-3.5 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-56 p-2 rounded-lg theme-card shadow-lg z-50 flex flex-col gap-1 border border-[var(--border-default)] bg-[var(--bg-surface)]">
                <div className="px-3 py-2.5 border-b border-[var(--border-subtle)]">
                  <p className="text-xs font-bold text-[var(--text-primary)]">{user.name}</p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate">{user.email}</p>
                  <span className="inline-block mt-1 text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    {user.tier || user.role}
                  </span>
                </div>

                {isStaff && (
                  <Link
                    href="/dashboard"
                    onClick={() => setShowUserDropdown(false)}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] rounded-md font-medium transition-colors"
                  >
                    <span>Staff Dashboard</span>
                  </Link>
                )}

                <Link
                  href="/login"
                  onClick={() => setShowUserDropdown(false)}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] rounded-md font-medium transition-colors"
                >
                  <span>Switch / Login Account</span>
                </Link>

                {/* Explicit Logout Option */}
                <button
                  onClick={() => {
                    logout()
                    setShowUserDropdown(false)
                    router.push("/login")
                  }}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs text-rose-500 hover:bg-rose-500/10 rounded-md font-bold transition-colors mt-1 border-t border-[var(--border-subtle)] cursor-pointer"
                >
                  <span>Log Out</span>
                  <span className="text-[10px] opacity-75">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="px-4 py-2 text-xs font-bold rounded-md gradient-btn shadow-md hover:scale-105 transition-transform flex items-center gap-1.5"
          >
            <span>Sign in</span>
          </Link>
        )}
      </div>
    </header>
  )
}
