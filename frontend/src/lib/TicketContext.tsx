"use client"

import React, { createContext, useContext, useState } from "react"

export interface Ticket {
  id: string
  subject: string
  description: string
  status: "open" | "in_progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high" | "urgent"
  category: string
  createdAt: Date
  updatedAt: Date
  customerName: string
  customerEmail: string
  assignedAgent?: string
  sentiment?: "positive" | "neutral" | "negative"
  aiSummary?: string
  refundAmount?: number
}

interface TicketContextType {
  tickets: Ticket[]
  updateTicketStatus: (id: string, status: Ticket["status"], extra?: Partial<Ticket>) => void
  approveRefund: (id: string, amount?: number) => void
  escalateTicket: (id: string, agentName?: string) => void
  closeTicket: (id: string) => void
  addTicket: (ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt">) => void
}

const initialTickets: Ticket[] = [
  {
    id: "TKT-001",
    subject: "Refund request for order #12345",
    description: "I would like to request a refund for my recent order. The product was damaged during shipping.",
    status: "open",
    priority: "high",
    category: "Refund",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
    customerName: "Alex Morgan",
    customerEmail: "alex.morgan@example.com",
    sentiment: "negative",
    aiSummary: "Customer requesting refund for damaged item. Order #12345.",
    refundAmount: 89.99,
  },
  {
    id: "TKT-002",
    subject: "Technical issue with login",
    description: "I cannot log into my account. Getting error code 500.",
    status: "in_progress",
    priority: "urgent",
    category: "Technical",
    createdAt: new Date(Date.now() - 1000 * 60 * 45),
    updatedAt: new Date(Date.now() - 1000 * 60 * 15),
    customerName: "Sarah Smith",
    customerEmail: "sarah@example.com",
    assignedAgent: "Sarah Connor (Support Lead)",
    sentiment: "negative",
    aiSummary: "Login issue with error code 500. Needs technical investigation.",
  },
  {
    id: "TKT-003",
    subject: "Track my order #98765",
    description: "When will my order be delivered?",
    status: "resolved",
    priority: "low",
    category: "Order Status",
    createdAt: new Date(Date.now() - 1000 * 60 * 120),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60),
    customerName: "Mike Johnson",
    customerEmail: "mike@example.com",
    assignedAgent: "KnowledgeAgent (AI)",
    sentiment: "neutral",
    aiSummary: "Customer inquiring about order delivery status. Answered by AI.",
  },
  {
    id: "TKT-004",
    subject: "Product quality complaint",
    description: "The product quality does not match the description.",
    status: "open",
    priority: "medium",
    category: "Quality",
    createdAt: new Date(Date.now() - 1000 * 60 * 180),
    updatedAt: new Date(Date.now() - 1000 * 60 * 180),
    customerName: "Emily Davis",
    customerEmail: "emily@example.com",
    sentiment: "negative",
    aiSummary: "Customer complaint about product quality not matching description.",
  },
]

const TicketContext = createContext<TicketContextType>({
  tickets: initialTickets,
  updateTicketStatus: () => {},
  approveRefund: () => {},
  escalateTicket: () => {},
  closeTicket: () => {},
  addTicket: () => {},
})

export function TicketProvider({ children }: { children: React.ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets)

  const updateTicketStatus = (id: string, status: Ticket["status"], extra?: Partial<Ticket>) => {
    setTickets(prev =>
      prev.map(t =>
        t.id === id
          ? {
              ...t,
              status,
              updatedAt: new Date(),
              ...extra,
            }
          : t
      )
    )
  }

  const approveRefund = (id: string, amount: number = 89.99) => {
    updateTicketStatus(id, "resolved", {
      refundAmount: amount,
      aiSummary: `Refund of $${amount} approved & dispatched.`,
    })
  }

  const escalateTicket = (id: string, agentName: string = "Sarah Connor (Support Lead)") => {
    updateTicketStatus(id, "in_progress", {
      priority: "urgent",
      assignedAgent: agentName,
      aiSummary: `Escalated to ${agentName}.`,
    })
  }

  const closeTicket = (id: string) => {
    updateTicketStatus(id, "closed", {
      aiSummary: "Issue resolved and ticket closed.",
    })
  }

  const addTicket = (ticketData: Omit<Ticket, "id" | "createdAt" | "updatedAt">) => {
    const id = `TKT-00${tickets.length + 1}`
    const newTicket: Ticket = {
      ...ticketData,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setTickets(prev => [newTicket, ...prev])
  }

  return (
    <TicketContext.Provider
      value={{
        tickets,
        updateTicketStatus,
        approveRefund,
        escalateTicket,
        closeTicket,
        addTicket,
      }}
    >
      {children}
    </TicketContext.Provider>
  )
}

export function useTickets() {
  return useContext(TicketContext)
}
