import "@fontsource/instrument-serif/400-italic.css"

import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/site/header"
import { BETA_START, BRAND_NAME } from "@/lib/brand"
import { About, JoinBeta, Footer } from "@/components/site/sections"
import { CityStrip, FloatingChips, RotatingWord, ScrollCue } from "@/components/site/hero-extras"

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-wash" />
      </div>
      <FloatingChips />

      <div className="flex flex-1 flex-col items-center justify-center px-4 pt-40 pb-16 sm:pt-44 text-center">
        <Badge
          variant="outline"
          className="mb-7 h-auto max-w-full gap-2 rounded-full border-border bg-card/80 px-3.5 py-1.5 text-xs font-normal whitespace-normal text-foreground backdrop-blur min-[400px]:text-sm sm:px-4"
        >
          <span aria-hidden className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          The brain behind your restaurant
          <span aria-hidden className="hidden h-3.5 w-px bg-border sm:inline" />
          <span className="hidden text-muted-foreground sm:inline">Beta opens {BETA_START}</span>
        </Badge>

        <h1 className="font-heading max-w-3xl text-[2.5rem] leading-[1.1] font-semibold tracking-tight text-balance min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
          Run your restaurant, <span className="serif-italic text-[1.08em]"><RotatingWord /></span>
        </h1>

        <p className="mt-5 max-w-lg text-lg leading-relaxed tracking-wide text-balance text-muted-foreground">
          {BRAND_NAME} remembers every order, bill and rupee, so you always know how your restaurant is really doing.
        </p>

        <div className="mt-8 flex w-full max-w-xs flex-col gap-3 min-[420px]:max-w-none min-[420px]:flex-row min-[420px]:justify-center">
          <Button asChild size="lg" className="h-11 rounded-md px-5 text-base">
            <a href="#beta">
              Join the beta
              <ArrowRight aria-hidden data-icon="inline-end" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-11 rounded-md bg-card/80 px-5 text-base">
            <a href="#product">See what's inside</a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Beta restaurants use the Essentials plan free until launch.</p>
        <CityStrip />
        <ScrollCue />

      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <JoinBeta />
      </main>
      <Footer />
    </div>
  )
}
