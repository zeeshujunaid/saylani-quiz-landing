import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TeacherCTA() {
  return (
    <section id="teacher" className="mx-auto max-w-6xl px-4 py-16">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">For Teachers</CardTitle>
        </CardHeader>
        <CardContent className="mx-auto max-w-3xl text-center text-muted-foreground">
          Create quizzes in minutes, set a secure password, go live, and see scores instantly. Use the dashboard to
          manage your question banks and sessions.
          <div className="mt-6 flex items-center justify-center gap-3">
              <Button className="bg-primary text-primary-foreground">Start a Live Quiz</Button>
              <Button variant="outline">Create Practice Quiz</Button>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
