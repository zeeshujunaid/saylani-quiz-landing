import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Features() {
  return (
    <section id="live" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold text-balance">Built for Classes and Practice</h2>
        <p className="mt-2 text-muted-foreground">
          Seamless live sessions with secure access plus a rich practice library.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Join Live with Password</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Teachers start a live quiz and share a room password. Students enter and compete in real time.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Practice Any Topic</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Topic-wise practice quizzes help students master concepts at their own pace.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Teacher Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Create quizzes, set passwords, schedule live sessions, and review results in one place.
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
