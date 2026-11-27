import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "ISE — customer support run by ten cooperating agents"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const ticks = Array.from({ length: 10 }, (_, i) => i)

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f2eee5",
          padding: "72px 80px",
          color: "#1e1a13",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="7" fill="#c63f15" />
            {ticks.map((i) => {
              const a = (i * 36 * Math.PI) / 180
              const r1 = i === 0 ? 12 : 11
              const r2 = 8.2
              return (
                <line
                  key={i}
                  x1={16 + Math.sin(a) * r1}
                  y1={16 - Math.cos(a) * r1}
                  x2={16 + Math.sin(a) * r2}
                  y2={16 - Math.cos(a) * r2}
                  stroke="#fffaf3"
                  strokeOpacity={i === 0 ? 1 : 0.55}
                  strokeWidth={i === 0 ? 2.2 : 1.6}
                  strokeLinecap="round"
                />
              )
            })}
            <circle cx="16" cy="16" r="4.2" fill="#fffaf3" />
          </svg>
          <div style={{ fontSize: 56, fontWeight: 600, letterSpacing: -2 }}>ise</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 980 }}>
            Ten agents on every ticket. A human one click away.
          </div>
          <div style={{ fontSize: 26, color: "#6f6759", fontFamily: "monospace", letterSpacing: 1 }}>
            INTELLIGENT SUPPORT ENGINE
          </div>
        </div>
      </div>
    ),
    size,
  )
}
