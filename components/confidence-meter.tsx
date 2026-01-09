"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface ConfidenceMeterProps {
  confidence: number
}

export function ConfidenceMeter({ confidence }: ConfidenceMeterProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const percentage = confidence * 100
  const circumference = 2 * Math.PI * 80

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(percentage)
    }, 100)
    return () => clearTimeout(timer)
  }, [percentage])

  const getColor = (value: number) => {
    if (value >= 70) return "#00FF00"
    if (value >= 40) return "#FFD700"
    return "#FF4444"
  }

  return (
    <div className="relative h-48 w-48">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180">
        {/* Background circle */}
        <circle cx="90" cy="90" r="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
        {/* Animated progress circle */}
        <motion.circle
          cx="90"
          cy="90"
          r="80"
          fill="none"
          stroke={getColor(animatedValue)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{
            strokeDashoffset: circumference - (circumference * animatedValue) / 100,
          }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 10px ${getColor(animatedValue)})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-bold"
          style={{ color: getColor(animatedValue) }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {animatedValue.toFixed(1)}%
        </motion.span>
        <span className="text-sm text-muted-foreground">Сенімділік</span>
      </div>
    </div>
  )
}
