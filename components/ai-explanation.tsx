"use client"

import { motion } from "framer-motion"
import { Brain } from "lucide-react"

interface PredictionResult {
  prediction: string
  confidence: number
  all_predictions: Record<string, string>
  all_confidences: Record<string, number>
}

interface AIExplanationProps {
  result: PredictionResult
}

const defectDescriptions: Record<string, string> = {
  crazing: "сетка трещин на поверхности металла, вызванная термическими напряжениями",
  inclusion: "инородные включения в структуре металла",
  patches: "пятна или неоднородности на поверхности",
  pitted_surface: "питтинговая коррозия или точечные углубления",
  "rolled-in_scale": "вкатанная окалина, образовавшаяся при прокатке",
  scratches: "царапины или механические повреждения поверхности",
}

export function AIExplanation({ result }: AIExplanationProps) {
  const description = defectDescriptions[result.prediction] || "неизвестный тип дефекта"
  const confidenceLevel = result.confidence >= 0.7 ? "высокой" : result.confidence >= 0.4 ? "средней" : "низкой"

  const sortedDefects = Object.entries(result.all_confidences)
    .map(([key, conf]) => ({ name: result.all_predictions[key], confidence: conf }))
    .filter((d) => d.confidence > 0)
    .sort((a, b) => b.confidence - a.confidence)

  const secondBest = sortedDefects.length > 1 ? sortedDefects[1] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-panel rounded-2xl p-6 md:p-8"
    >
      <div className="mb-6 flex items-center gap-3">
        <Brain className="h-6 w-6 text-[#00FF00]" />
        <h3 className="text-xl font-bold text-foreground">Жасанды интеллект қорытындысы</h3>
      </div>

      <div className="space-y-4 rounded-xl bg-secondary/30 p-6 font-mono text-sm leading-relaxed text-foreground/90">
        <p>
          Модель считает, что наиболее вероятный дефект —{" "}
          <span className="text-[#00FF00] font-bold">{result.prediction}</span>, так как вероятность составляет{" "}
          {(result.confidence * 100).toFixed(1)}% с {confidenceLevel} степенью уверенности.
        </p>
        <p>
          Это означает наличие <span className="text-[#00FF00]">{description}</span>.
        </p>
        {secondBest && secondBest.confidence > 0.1 && (
          <p>
            Альтернативным вариантом может быть <span className="text-yellow-400">{secondBest.name}</span> с
            вероятностью {(secondBest.confidence * 100).toFixed(1)}%.
          </p>
        )}
        <p className="text-muted-foreground">
          Рекомендуется провести дополнительный визуальный осмотр для подтверждения результатов автоматической
          диагностики.
        </p>
      </div>
    </motion.div>
  )
}
