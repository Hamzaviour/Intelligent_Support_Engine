import Link from "next/link"
import { LogoMark } from "@/components/brand/Logo"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 text-center">
      <LogoMark size={56} variant="line" className="text-[var(--text-disabled)]" />
      <p className="eyebrow mt-6">Error 404</p>
      <h1 className="font-display text-4xl sm:text-5xl tracking-[-0.03em] mt-2">No desk at this address.</h1>
      <p className="text-sm text-[var(--text-secondary)] max-w-sm mt-4 leading-relaxed">
        The page you asked for was moved, or never existed. None of the ten agents could find it either.
      </p>
      <div className="flex items-center gap-3 mt-8">
        <Link href="/chat" className="gradient-btn px-4 py-2.5 text-sm font-medium rounded-md">
          Open support chat
        </Link>
        <Link href="/" className="px-4 py-2.5 text-sm rounded-md border border-[var(--border-default)] hover:bg-[var(--bg-surface)] transition-colors">
          Back home
        </Link>
      </div>
    </div>
  )
}
