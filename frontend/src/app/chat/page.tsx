"use client"

import { useEffect, useState } from "react"
import ChatWindow from "../components/chat/ChatWindow"
import { LogoMark } from "@/components/brand/Logo"

export default function ChatPage() {
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    let id = "guest"
    try {
      id = localStorage.getItem("ise_user_id") ?? ""
      if (!id) {
        id = "user-" + Math.random().toString(36).slice(2, 10)
        localStorage.setItem("ise_user_id", id)
      }
    } catch {}
    setUserId(id)
  }, [])

  if (!userId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-base)]">
        <LogoMark size={40} spinning />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] flex flex-col overflow-hidden font-sans">
      <main className="flex-1 flex flex-col min-h-0">
        <ChatWindow userId={userId} />
      </main>
    </div>
  )
}
