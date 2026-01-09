"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Loader2, FileImage, X, Scan } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ResultSection } from "@/components/result-section"

interface PredictionResult {
  prediction: string
  confidence: number
  all_predictions: Record<string, string>
  all_confidences: Record<string, number>
}

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      setFile(droppedFile)
      setPreview(URL.createObjectURL(droppedFile))
      setResult(null)
      setError(null)
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setResult(null)
      setError(null)
    }
  }, [])

  const handleClear = useCallback(() => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
  }, [])

  const handleAnalyze = async () => {
    if (!file) return

    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("https://tynyshtyk-btynneu-det.hf.space/NEU-DET", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Талдау кезінде қате орын алды")
      }

      const data: PredictionResult = await response.json()
      setResult(data)
    } catch {
      setError("Сервермен байланыс орнату мүмкін болмады. Қайталап көріңіз.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative overflow-hidden rounded-2xl glass-panel transition-all duration-300 ${
              isDragging ? "neon-border scale-[1.02]" : "border border-border"
            }`}
          >
            {/* Animated border */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <div className="absolute inset-[-2px] animated-border opacity-50" />
            </div>

            <div className="relative p-8 md:p-12">
              <AnimatePresence mode="wait">
                {!file ? (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12"
                  >
                    <div className="mb-6 rounded-full bg-[#00FF00]/10 p-6 animate-float">
                      <Upload className="h-12 w-12 text-[#00FF00]" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">
                      Суретті жүктеңіз немесе сүйреп әкеліңіз
                    </h3>
                    <p className="mb-6 text-muted-foreground">PNG, JPG форматтары қолдау көрсетіледі</p>
                    <label>
                      <input type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
                      <Button
                        asChild
                        size="lg"
                        className="bg-[#00FF00] text-black hover:bg-[#00FF00]/80 cursor-pointer"
                      >
                        <span>
                          <FileImage className="mr-2 h-5 w-5" />
                          Файлды таңдау
                        </span>
                      </Button>
                    </label>
                  </motion.div>
                ) : (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="relative mx-auto max-w-md overflow-hidden rounded-xl neon-border">
                      <button
                        onClick={handleClear}
                        className="absolute right-2 top-2 z-10 rounded-full bg-black/50 p-2 transition-colors hover:bg-black/70"
                      >
                        <X className="h-4 w-4 text-white" />
                      </button>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={preview! || "/placeholder.svg"} alt="Жүктелген сурет" className="h-auto w-full" />
                      {isLoading && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                          <div className="h-full w-1 bg-[#00FF00]/50 animate-scan absolute" />
                        </div>
                      )}
                    </div>

                    {error && (
                      <div className="rounded-lg bg-destructive/10 border border-destructive p-4 text-center text-destructive">
                        {error}
                      </div>
                    )}

                    <div className="flex justify-center gap-4">
                      <Button
                        onClick={handleAnalyze}
                        disabled={isLoading}
                        size="lg"
                        className="bg-[#00FF00] text-black hover:bg-[#00FF00]/80 min-w-[200px]"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Талдау жүруде...
                          </>
                        ) : (
                          <>
                            <Scan className="mr-2 h-5 w-5" />
                            Талдауды бастау
                          </>
                        )}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence>{result && <ResultSection result={result} imageFile={file!} />}</AnimatePresence>
      </div>
    </section>
  )
}
