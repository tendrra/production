"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Lightbulb } from "lucide-react"

interface SuggestedQuestionsProps {
  questions: string[]
  isLoading: boolean
  onSelect: (question: string) => void
}

export function SuggestedQuestions({ questions, isLoading, onSelect }: SuggestedQuestionsProps) {
  if (!questions || questions.length === 0 || isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mt-8 p-6 bg-gray-900/50 rounded-xl border border-gray-800"
    >
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="h-4 w-4 text-yellow-500" />
        <span className="text-sm font-medium text-gray-300">Suggested Questions</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {questions.map((question, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSelect(question)}
              className="w-full text-left justify-start h-auto p-3 text-gray-300 hover:text-white hover:bg-gray-800 border border-gray-800 hover:border-gray-700 rounded-lg"
            >
              <span className="text-sm leading-relaxed">{question}</span>
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
