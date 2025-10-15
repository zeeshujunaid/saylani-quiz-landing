import { Button } from "@/components/ui/button";
import Link from "next/link"


export function DownloadCTA() {
  const downloadHref = "/saylaniquizapp.apk"; // replace with your file path/name when you add it

  return (
    <section className="bg-accent">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="text-3xl font-semibold text-balance">Get the App</h2>
        <p className="mt-2 text-muted-foreground">
          Download the latest build and start practicing or hosting live
          quizzes.
        </p>

        <div className="flex flex-row justify-center gap-7 align-center text-center ">
          {/* Use a plain anchor with download attribute for immediate file save when available */}
          <a
            href={downloadHref}
            download
            aria-label="Download the 01SAYLANI QUIZ APP"
            className="mt-6 inline-block"
          >
            <Button size="lg" className="bg-primary text-primary-foreground">
              Download the App
            </Button>
          </a>

          <Link
            href="https://github.com/zeeshujunaid/SAYLANIQUIZAPP"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block"
          >
            <Button size="lg" className="bg-primary text-primary-foreground">
              Source Code
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
