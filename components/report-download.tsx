"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FileText, Download, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  HeadingLevel,
  AlignmentType,
  ImageRun,
} from "docx"

interface PredictionResult {
  prediction: string
  confidence: number
  all_predictions: Record<string, string>
  all_confidences: Record<string, number>
}

interface ReportDownloadProps {
  result: PredictionResult
  imageFile: File
}

const defectDescriptions: Record<string, string> = {
  crazing: "сетка трещин на поверхности металла, вызванная термическими напряжениями",
  inclusion: "инородные включения в структуре металла",
  patches: "пятна или неоднородности на поверхности",
  pitted_surface: "питтинговая коррозия или точечные углубления",
  "rolled-in_scale": "вкатанная окалина, образовавшаяся при прокатке",
  scratches: "царапины или механические повреждения поверхности",
}

export function ReportDownload({ result, imageFile }: ReportDownloadProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateReport = async () => {
    setIsGenerating(true)

    try {
      // Convert image to base64
      const imageBuffer = await imageFile.arrayBuffer()
      const imageUint8Array = new Uint8Array(imageBuffer)

      const description = defectDescriptions[result.prediction] || "неизвестный тип дефекта"
      const confidenceLevel = result.confidence >= 0.7 ? "высокой" : result.confidence >= 0.4 ? "средней" : "низкой"

      const sortedDefects = Object.entries(result.all_confidences)
        .map(([key, conf]) => ({ name: result.all_predictions[key], confidence: conf }))
        .sort((a, b) => b.confidence - a.confidence)

      const doc = new Document({
        sections: [
          {
            properties: {},
            children: [
              new Paragraph({
                text: "NEU Surface Detector",
                heading: HeadingLevel.TITLE,
                alignment: AlignmentType.CENTER,
              }),
              new Paragraph({
                text: "Отчёт об анализе дефектов поверхности стали",
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
              }),
              new Paragraph({
                text: `Дата анализа: ${new Date().toLocaleString("ru-RU")}`,
                spacing: { before: 400, after: 400 },
              }),
              new Paragraph({
                text: "Анализируемое изображение:",
                heading: HeadingLevel.HEADING_2,
              }),
              new Paragraph({
                children: [
                  new ImageRun({
                    data: imageUint8Array,
                    transformation: {
                      width: 400,
                      height: 300,
                    },
                    type: "png",
                  }),
                ],
                spacing: { before: 200, after: 400 },
              }),
              new Paragraph({
                text: "Результат анализа",
                heading: HeadingLevel.HEADING_2,
              }),
              new Paragraph({
                children: [
                  new TextRun({ text: "Обнаруженный дефект: ", bold: true }),
                  new TextRun({ text: result.prediction, bold: true, color: "00AA00" }),
                ],
                spacing: { before: 200 },
              }),
              new Paragraph({
                children: [
                  new TextRun({ text: "Уверенность модели: ", bold: true }),
                  new TextRun({ text: `${(result.confidence * 100).toFixed(1)}%` }),
                ],
                spacing: { before: 100 },
              }),
              new Paragraph({
                text: "Таблица вероятностей всех дефектов",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 400 },
              }),
              new Table({
                width: {
                  size: 100,
                  type: WidthType.PERCENTAGE,
                },
                rows: [
                  new TableRow({
                    children: [
                      new TableCell({
                        children: [new Paragraph({ text: "Тип дефекта", alignment: AlignmentType.CENTER })],
                      }),
                      new TableCell({
                        children: [new Paragraph({ text: "Вероятность", alignment: AlignmentType.CENTER })],
                      }),
                    ],
                  }),
                  ...sortedDefects.map(
                    (defect) =>
                      new TableRow({
                        children: [
                          new TableCell({
                            children: [new Paragraph(defect.name)],
                          }),
                          new TableCell({
                            children: [
                              new Paragraph({
                                text: `${(defect.confidence * 100).toFixed(1)}%`,
                                alignment: AlignmentType.CENTER,
                              }),
                            ],
                          }),
                        ],
                      }),
                  ),
                ],
              }),
              new Paragraph({
                text: "Заключение ИИ",
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 400 },
              }),
              new Paragraph({
                text: `Модель считает, что наиболее вероятный дефект — ${result.prediction}, так как вероятность составляет ${(result.confidence * 100).toFixed(1)}% с ${confidenceLevel} степенью уверенности. Это означает наличие ${description}. Рекомендуется провести дополнительный визуальный осмотр для подтверждения результатов автоматической диагностики.`,
                spacing: { before: 200 },
              }),
              new Paragraph({
                text: "---",
                alignment: AlignmentType.CENTER,
                spacing: { before: 400 },
              }),
              new Paragraph({
                text: "Сформировано системой NEU Surface Detector",
                alignment: AlignmentType.CENTER,
                spacing: { before: 100 },
              }),
            ],
          },
        ],
      })

      const blob = await Packer.toBlob(doc)
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `NEU_Report_${new Date().toISOString().split("T")[0]}.docx`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("[v0] Error generating report:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-panel rounded-2xl p-6 md:p-8"
    >
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <FileText className="h-6 w-6 text-[#00FF00]" />
          <div>
            <h3 className="text-lg font-bold text-foreground">Есепті жүктеу</h3>
            <p className="text-sm text-muted-foreground">Word форматында толық есеп</p>
          </div>
        </div>

        <Button
          onClick={generateReport}
          disabled={isGenerating}
          size="lg"
          className="bg-[#00FF00] text-black hover:bg-[#00FF00]/80"
        >
          {isGenerating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Құрылуда...
            </>
          ) : (
            <>
              <Download className="mr-2 h-5 w-5" />
              Word форматында есепті жүктеу
            </>
          )}
        </Button>
      </div>
    </motion.div>
  )
}
