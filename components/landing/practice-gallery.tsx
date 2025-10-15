import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const screenshots = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-15%20at%2001.13.01_00edf31b-eT80TTfTUNb767NqpjU2M29B5cFdn6.jpg",
    alt: "Practice Quizzes screen with multiple categories",
    caption: "Practice Quizzes",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-15%20at%2001.13.00_0a4a7151-9fQYcJcPwQ44RS0Pkb1UfXurd48AXV.jpg",
    alt: "Quiz question with multiple choice and Next button",
    caption: "Answer Questions",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-15%20at%2001.13.00_403512d0-2NHUifUfZzfspJPnDShB2rErDXX1NE.jpg",
    alt: "Quiz complete modal showing score and save options",
    caption: "Track Your Score",
  },
]

export function PracticeGallery() {
  return (
    <section id="practice" className="bg-muted/60">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold text-balance">Practice Experience</h2>
          <p className="mt-2 text-muted-foreground">Clean, focused screens that keep students engaged and learning.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {screenshots.map((s) => (
            <Card key={s.src} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[9/16] w-full">
                  <Image
                    src={s.src || "/placeholder.svg"}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                    // Use crossOrigin to avoid canvas CORS issues if ever drawn
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="p-4 text-center text-sm text-muted-foreground">{s.caption}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
