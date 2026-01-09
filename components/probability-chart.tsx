"use client"

import { motion } from "framer-motion"
import { BarChart3 } from "lucide-react"

interface ProbabilityChartProps {
  predictions: Record<string, string>
  confidences: Record<string, number>
  mainPrediction: string
}

export function ProbabilityChart({ predictions, confidences, mainPrediction }: ProbabilityChartProps) {
  const items = Object.entries(predictions)
    .map(([key, name]) => ({
      name,
      confidence: confidences[key] || 0,
      isMain: name === mainPrediction,
    }))
    .sort((a, b) => b.confidence - a.confidence)

  return (
    <div className="glass-panel rounded-2xl p-6 md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <BarChart3 className="h-6 w-6 text-[#00FF00]" />
        <h3 className="text-xl font-bold text-foreground">Барлық ықтимал ақаулар</h3>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className={`font-mono text-sm ${item.isMain ? "text-[#00FF00] font-bold" : "text-foreground"}`}>
                {item.name}
              </span>
              <span className={`text-sm font-medium ${item.isMain ? "text-[#00FF00]" : "text-muted-foreground"}`}>
                {(item.confidence * 100).toFixed(1)}%
              </span>
            </div>
            <div className="relative h-3 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className={`absolute inset-y-0 left-0 rounded-full ${
                  item.isMain ? "bg-[#00FF00]" : "bg-muted-foreground/50"
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${item.confidence * 100}%` }}
                transition={{ duration: 1, delay: 0.2 + index * 0.1 }}
                style={{
                  boxShadow: item.isMain ? "0 0 10px rgba(0, 255, 0, 0.5)" : "none",
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
