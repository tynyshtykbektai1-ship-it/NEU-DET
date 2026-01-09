"use client"

import { motion } from "framer-motion"
import { ConfidenceMeter } from "@/components/confidence-meter"
import { ProbabilityChart } from "@/components/probability-chart"
import { AIExplanation } from "@/components/ai-explanation"
import { ReportDownload } from "@/components/report-download"
import { CheckCircle2 } from "lucide-react"

interface PredictionResult {
  prediction: string
  confidence: number
  all_predictions: Record<string, string>
  all_confidences: Record<string, number>
}

interface ResultSectionProps {
  result: PredictionResult
  imageFile: File
}

export function ResultSection({ result, imageFile }: ResultSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.6 }}
      className="mt-8 space-y-6"
    >
      {/* Main Result Card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 neon-border">
        <div className="mb-6 flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#00FF00]" />
          <h2 className="text-2xl font-bold text-foreground">Талдау нәтижесі</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="glass-panel rounded-xl p-6">
              <p className="mb-2 text-sm font-medium text-muted-foreground">Анықталған ақау:</p>
              <p className="text-3xl font-bold neon-text font-mono">{result.prediction}</p>
            </div>

            <div className="glass-panel rounded-xl p-6">
              <p className="mb-2 text-sm font-medium text-muted-foreground">Сенімділік:</p>
              <p className="text-3xl font-bold text-foreground">{(result.confidence * 100).toFixed(1)}%</p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ConfidenceMeter confidence={result.confidence} />
          </div>
        </div>
      </div>

      {/* Probability Breakdown */}
      <ProbabilityChart
        predictions={result.all_predictions}
        confidences={result.all_confidences}
        mainPrediction={result.prediction}
      />

      {/* AI Explanation */}
      <AIExplanation result={result} />

      {/* Download Report */}
      <ReportDownload result={result} imageFile={imageFile} />
    </motion.div>
  )
}
