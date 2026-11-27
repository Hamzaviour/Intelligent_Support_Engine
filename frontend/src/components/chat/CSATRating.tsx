"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface CSATRatingProps {
  conversationId: string
  onComplete: (score: number, feedback?: string) => void
}

export function CSATRating({ conversationId, onComplete }: CSATRatingProps) {
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [feedback, setFeedback] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async () => {
    if (selectedRating === null) return

    try {
      await onComplete(selectedRating, feedback || undefined)
      setSubmitted(true)
    } catch (error) {
      console.error("Failed to submit feedback:", error)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-4 right-4 bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg p-4 shadow-lg max-w-xs"
      >
        <p className="text-sm text-[var(--text-primary)]">Thank you for your feedback.</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 bg-[var(--bg-card)] border border-[var(--border-default)] rounded-lg p-4 shadow-lg max-w-xs"
    >
      <p className="text-sm text-[var(--text-primary)] mb-3">Rate your experience</p>
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setSelectedRating(star)}
            className="transition-all duration-150 hover:scale-110"
          >
            <Star
              className={`w-6 h-6 ${
                star <= (selectedRating || 0)
                  ? "text-[var(--warn)] fill-[var(--warn)]"
                  : "text-[var(--text-disabled)]"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Optional: Tell us more..."
        className="w-full bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-lg px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] resize-none mb-3"
        rows={2}
      />
      <button
        onClick={handleSubmit}
        disabled={selectedRating === null}
        className="w-full bg-[var(--accent-primary)] hover:bg-[var(--accent-secondary)] disabled:bg-[var(--border-default)] disabled:text-[var(--text-disabled)] text-white text-sm font-medium py-2 rounded-lg transition-colors duration-150"
      >
        Submit Rating
      </button>
    </motion.div>
  )
}
