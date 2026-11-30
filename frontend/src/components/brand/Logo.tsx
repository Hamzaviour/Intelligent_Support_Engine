import React from "react"

/*
  ISE brand mark: "the dial".
  Ten ticks around a ring, one per agent, and a solid centre: the customer.
  The tick at twelve o'clock is long and inked in the accent, the agent
  holding the message right now. Reads as a switchboard dial, a stamp, a clock.
*/

const TICKS = Array.from({ length: 10 }, (_, i) => i)

interface MarkProps {
  size?: number
  className?: string
  /** "solid" = accent tile with paper ticks; "line" = inked ticks on transparent */
  variant?: "solid" | "line"
  /** spin the active tick around the dial (used for loading states) */
  spinning?: boolean
  title?: string
}

export function LogoMark({ size = 32, className = "", variant = "solid", spinning = false, title = "ISE" }: MarkProps) {
  const solid = variant === "solid"
  const fg = solid ? "#fffaf3" : "currentColor"
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label={title}
      className={className}
    >
      {solid && <rect width="32" height="32" rx="7" fill="var(--accent-primary)" />}
      <g transform="translate(16 16)">
        {TICKS.map((i) => (
          <line
            key={i}
            x1="0"
            y1={i === 0 ? -12 : -11}
            x2="0"
            y2="-8.2"
            stroke={fg}
            strokeOpacity={i === 0 ? 1 : 0.55}
            strokeWidth={i === 0 ? 2.2 : 1.6}
            strokeLinecap="round"
            transform={`rotate(${i * 36})`}
          />
        ))}
        {spinning && (
          <line
            x1="0" y1="-12" x2="0" y2="-8.2"
            stroke={solid ? fg : "var(--accent-primary)"}
            strokeWidth="2.4"
            strokeLinecap="round"
            className="ise-dial-sweep"
          />
        )}
        <circle r="4.2" fill={solid ? fg : "var(--accent-primary)"} />
      </g>
    </svg>
  )
}

interface LogoProps {
  size?: number
  className?: string
  /** show the "Support Engine" descriptor next to the wordmark */
  descriptor?: boolean
}

export function Logo({ size = 30, className = "", descriptor = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.35rem] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
          style={{ fontVariationSettings: "'SOFT' 50, 'opsz' 48" }}
        >
          ise
        </span>
        {descriptor && (
          <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-muted)] mt-0.5">
            Support Engine
          </span>
        )}
      </span>
    </span>
  )
}
