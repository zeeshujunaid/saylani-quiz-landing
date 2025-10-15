"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Hero() {
  return (
    <header
      className="relative isolate h-[90vh] flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url(/images/bg.jpg)" }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-2xl">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <Image
            src="/images/saylanicon.png"
            alt="Saylani Quiz App Logo"
            width={96}
            height={96}
            className="h-24 w-24 rounded-full border-2 border-white/30 shadow-lg"
          />
        </div>

        <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur-md">
          Live + Practice Quizzes
        </span>

        <h1 className="mt-6 text-5xl font-bold sm:text-6xl drop-shadow-lg">
          SAYLANI QUIZ APP
        </h1>

        <p className="mt-4 text-lg text-gray-200 leading-relaxed">
          Students join live quizzes with a teacher-set password, practice anytime, and track progress.
          Teachers manage quizzes from an easy dashboard.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="#practice">
            <Button
              size="lg"
              variant="default"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-md transition-all"
            >
              Start Practicing
            </Button>
          </Link>
          <Link href="#live">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-black hover:bg-green-100 hover:text-black px-8 py-3 rounded-xl transition-all"
            >
              Join Live Quiz
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
