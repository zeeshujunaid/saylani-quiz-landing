import type React from "react"
import { Hero } from "@/components/landing/hero"
import { Features } from "@/components/landing/features"
import { PracticeGallery } from "@/components/landing/practice-gallery"
import { TeacherCTA } from "@/components/landing/teacher-cta"
import { DownloadCTA } from "@/components/landing/download-cta"

export default function Page() {
  return (
    <main
      style={
        {
          // brand green and neutrals (3-5 color palette)
          // primary (green), primary-foreground (white), accent (light mint), muted (very light mint)
          ["--primary"]: "oklch(0.68 0.18 150)",
          ["--primary-foreground"]: "oklch(0.99 0 0)",
          ["--accent"]: "oklch(0.96 0.03 150)",
          ["--muted"]: "oklch(0.98 0.02 150)",
        } as React.CSSProperties
      }
      className="bg-background text-foreground"
    >
      <Hero />
      <Features />
      <PracticeGallery />
      <TeacherCTA />
      <DownloadCTA />
      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SAYLANI QUIZ APP
        </div>
      </footer>
    </main>
  )
}
