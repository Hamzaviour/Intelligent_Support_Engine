import {
  Brain, Contact, Compass, HeartPulse, LibraryBig, ReceiptText, Ticket, Siren, MessageSquareText, LineChart,
  type LucideIcon,
} from "lucide-react"

export interface AgentSpec {
  id: string
  name: string
  /** short verb phrase shown while the agent is working */
  doing: string
  role: string
  icon: LucideIcon
  /** pipeline stage: 0 read, 1 context, 2 resolve, 3 reply */
  stage: 0 | 1 | 2 | 3
}

/** The ten agents, in the order a message meets them. Mirrors backend/agents. */
export const AGENTS: AgentSpec[] = [
  { id: "intent", name: "Intent", doing: "Reading the request", role: "Classifies refund, billing, technical, complaint.", icon: Compass, stage: 0 },
  { id: "sentiment", name: "Sentiment", doing: "Gauging the mood", role: "Scores frustration so tone and routing adapt.", icon: HeartPulse, stage: 0 },
  { id: "memory", name: "Memory", doing: "Recalling the thread", role: "Loads session history and past conversations.", icon: Brain, stage: 1 },
  { id: "crm", name: "CRM", doing: "Pulling the account", role: "Profile, VIP tier, recent orders.", icon: Contact, stage: 1 },
  { id: "knowledge", name: "Knowledge", doing: "Searching the handbook", role: "RAG search over your support articles.", icon: LibraryBig, stage: 2 },
  { id: "refund", name: "Refund", doing: "Checking refund rules", role: "Validates policy and issues automatic returns.", icon: ReceiptText, stage: 2 },
  { id: "ticket", name: "Ticket", doing: "Filing the ticket", role: "Opens and tracks tickets against SLA.", icon: Ticket, stage: 2 },
  { id: "escalation", name: "Escalation", doing: "Deciding on a hand-off", role: "Calls in a human when frustration runs high.", icon: Siren, stage: 2 },
  { id: "conversation", name: "Conversation", doing: "Drafting the reply", role: "Writes the answer in your brand's voice.", icon: MessageSquareText, stage: 3 },
  { id: "analytics", name: "Analytics", doing: "Logging the outcome", role: "Records FRT, resolution, latency, CSAT.", icon: LineChart, stage: 3 },
]

export const STAGES = ["Read", "Context", "Resolve", "Reply"] as const
