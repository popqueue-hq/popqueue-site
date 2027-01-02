import { ArrowRight } from "lucide-react"

import ownerHomeUrl from "@/assets/product/owner-home.webp"
import ownerHomeSmallUrl from "@/assets/product/owner-home-small.webp"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/site/header"
import { Product, JoinBeta, Footer } from "@/components/site/sections"
import { BETA_OFFER_SHORT, BETA_RANGE_SHORT, BRAND_NAME } from "@/lib/brand"

function Hero() {
  return (
    <section id="top" className="px-5 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Run your restaurant, smarter.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Billing, kitchen, stock and your team in one place, so you always know how the day is going.
          </p>

          <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row">
            <Button asChild size="lg" className="h-11 rounded-md px-5 text-base">
              <a href="#beta">
                Join the beta
                <ArrowRight aria-hidden data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 rounded-md px-5 text-base">
              <a href="#product">See the product</a>
            </Button>
          </div>

          <p className="mt-6 flex items-center gap-2.5 text-sm text-muted-foreground">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-[var(--coral)]" />
            <span>
              {BETA_RANGE_SHORT} <span aria-hidden>·</span> {BETA_OFFER_SHORT}
            </span>
          </p>
        </div>

        <figure className="mt-16 sm:mt-20">
          <div className="overflow-hidden rounded-lg border border-border bg-card shadow-[0_1px_2px_rgb(29_27_34/0.04),0_12px_40px_-12px_rgb(29_27_34/0.12)]">
            {/* Phones get a close crop of the same screen, so the numbers stay readable. */}
            <picture>
              <source media="(min-width: 640px)" srcSet={ownerHomeUrl} width={1440} height={740} />
              <img
                src={ownerHomeSmallUrl}
                alt={`The ${BRAND_NAME} owner home screen: today's sales, bills, average bill, sales by hour and a discounts check`}
                width={600}
                height={480}
                className="block h-auto w-full"
              />
            </picture>
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">Owner home screen. Sample data.</figcaption>
        </figure>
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
        <Product />
        <JoinBeta />
      </main>
      <Footer />
    </div>
  )
}
