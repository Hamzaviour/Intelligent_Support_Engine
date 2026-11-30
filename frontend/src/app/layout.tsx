import type { Metadata } from "next"
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./lib/ThemeContext"
import { AuthProvider } from "@/lib/AuthContext"
import { TicketProvider } from "@/lib/TicketContext"
import { CommandPalette } from "@/components/layout/CommandPalette"

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "opsz"] })
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" })
const jbmono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jbmono" })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "ISE — Intelligent Support Engine", template: "%s · ISE" },
  description: "Customer support run by ten cooperating agents, with a human desk one click away.",
  applicationName: "ISE",
  openGraph: { title: "ISE — Intelligent Support Engine", description: "Ten agents on every ticket. A human one click away.", type: "website" },
  twitter: { card: "summary_large_image" },
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2eee5" },
    { media: "(prefers-color-scheme: dark)", color: "#14120e" },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="signal" suppressHydrationWarning className={`${fraunces.variable} ${instrument.variable} ${jbmono.variable}`}>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <TicketProvider>
              {children}
              <CommandPalette />
            </TicketProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
