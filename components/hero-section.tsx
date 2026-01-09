"use client"

import { motion } from "framer-motion"
import { Cpu, Scan, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative px-4 pt-20 pb-12">
      <div className="mx-auto max-w-6xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 neon-border">
            <Cpu className="h-4 w-4 text-[#00FF00]" />
            <span className="text-sm font-medium text-[#00FF00]">AI-Powered Detection</span>
          </div>

          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance">
            <span className="neon-text">NEU Surface Detector</span>
          </h1>

          <h2 className="mb-6 text-2xl font-semibold text-foreground/90 md:text-3xl text-balance">
            Болат бетінің ақауларын жасанды интеллект арқылы анықтау
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground">
            Металл сапасын автоматты түрде талдау жүйесі
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {[
            { icon: Scan, title: "Жылдам талдау", desc: "Секунд ішінде нәтиже" },
            { icon: Shield, title: "Жоғары дәлдік", desc: "99%+ сенімділік деңгейі" },
            { icon: Cpu, title: "Терең оқыту", desc: "CNN негізіндегі модель" },
          ].map((feature, i) => (
            <div key={i} className="glass-panel rounded-xl p-6 transition-all duration-300 hover:neon-border">
              <feature.icon className="mb-3 h-8 w-8 text-[#00FF00]" />
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
