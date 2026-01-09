import { HeroSection } from "@/components/hero-section"
import { UploadSection } from "@/components/upload-section"
import { NeuralBackground } from "@/components/neural-background"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <NeuralBackground />
      <div className="relative z-10">
        <HeroSection />
        <UploadSection />
      </div>
    </main>
  )
}
