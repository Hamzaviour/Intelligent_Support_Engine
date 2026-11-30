import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const chatApi = {
  sendMessage: (content: string, userId: string) =>
    api.post('/chat/message', { content, user_id: userId }),

  streamMessage: (content: string, userId: string): EventSource => {
    // Simple implementation for MVP
    return new EventSource(`${API_BASE_URL}/chat/stream`)
  },

  getHistory: (conversationId: string) =>
    api.get(`/chat/history/${conversationId}`),

  submitFeedback: (conversationId: string, score: number, feedback?: string) =>
    api.post('/chat/feedback', { conversation_id: conversationId, score, feedback }),
}

export const ticketApi = {
  getTickets: (filters?: { priority?: string; status?: string }) =>
    api.get('/tickets/list', { params: filters }),

  getTicket: (ticketId: string) =>
    api.get(`/tickets/${ticketId}`),

  createTicket: (data: { subject: string; description: string; priority: string }) =>
    api.post('/tickets/create', data),
}

export const crmApi = {
  getProfile: (userId: string) =>
    api.get(`/crm/profile/${userId}`),
}

export const refundApi = {
  processRefund: (data: { order_id: string; amount: number; reason: string }) =>
    api.post('/refunds/process', data),
}

export const analyticsApi = {
  getMetrics: (timeRange: { start: string; end: string }) =>
    api.get('/analytics/metrics', { params: timeRange }),
}

export { api }