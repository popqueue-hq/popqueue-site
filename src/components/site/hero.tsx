import { ArrowRight, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/site/reveal"
import { ShotImage } from "@/components/site/shot-image"
import { BETA_OFFER_SHORT, BETA_RANGE_SHORT } from "@/lib/brand"
import { BILL_SHOT, HOME_SHOT, HOME_SHOT_MOBILE, KOT_SHOT } from "@/lib/product-shots"

// The beta dates and offer as a small link above the headline.
function BetaPill() {
  return (
    <a
      href="#beta"
      className="group inline-flex max-w-full items-center gap-2.5 rounded-md border border-border bg-background/80 py-1 pr-2.5 pl-1 text-xs text-muted-foreground sm:text-[13px] shadow-[0_1px_2px_rgb(29_27_34/0.04)] backdrop-blur transition-colors hover:border-input hover:text-foreground"
    >
      <span className="rounded-sm bg-[var(--plum-tint)] px-1.5 py-0.5 text-xs font-medium text-primary">Beta</span>
      <span className="whitespace-nowrap">
        {BETA_RANGE_SHORT.replace(/^Beta /, "")}
        <span className="hidden sm:inline">
          <span aria-hidden className="mx-1.5 text-input">
            /
          </span>
          {BETA_OFFER_SHORT}
        </span>
      </span>
      <ChevronRight aria-hidden className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

// The real owner home screen on a tinted panel, with a kitchen ticket and a bill total from the app layered over
// its corners for depth. The screens come from src/lib/product-shots.ts.
function ProductShowcase() {
  return (
    <figure className="relative mt-14 sm:mt-20">
      <div className="hero-panel relative overflow-hidden rounded-xl border border-border px-3 pt-3 sm:px-8 sm:pt-8 lg:px-12 lg:pt-12">
        <div className="shot-fade relative rounded-t-lg border border-b-0 border-[rgb(29_27_34/0.1)] bg-white/70 p-1 shadow-[0_0_0_1px_rgb(255_255_255/0.6)_inset,0_30px_80px_-20px_rgb(74_33_137/0.28),0_12px_24px_-12px_rgb(29_27_34/0.12)] sm:p-1.5">
          <div className="overflow-hidden rounded-t-md border border-b-0 border-border">
            <ShotImage
              shot={HOME_SHOT}
              small={HOME_SHOT_MOBILE}
              sizes="(min-width: 1152px) 1024px, 90vw"
              eager
            />
          </div>
        </div>
      </div>

      <Reveal
        delay={350}
        className="absolute -bottom-8 -left-3 hidden w-[clamp(200px,22vw,260px)] md:block xl:-left-8"
      >
        <div className="layer-card">
          <ShotImage shot={KOT_SHOT} sizes="260px" />
        </div>
      </Reveal>
      <Reveal
        delay={500}
        className="absolute right-[-12px] bottom-[16%] hidden w-[clamp(240px,26vw,310px)] lg:block xl:right-[-32px]"
      >
        <div className="layer-card">
          <ShotImage shot={BILL_SHOT} sizes="310px" />
        </div>
      </Reveal>

      <figcaption className="mt-5 text-center text-xs text-muted-foreground md:mt-14">
        Real screens from the app, with sample data.
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pt-28 pb-12 sm:px-8 sm:pt-36 sm:pb-16">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Reveal>
            <BetaPill />
          </Reveal>

          <Reveal as="h1" delay={80} className="mt-7 text-[2.75rem] leading-[1] font-semibold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[5rem]">
            Run your restaurant,<br className="hidden sm:block" /> <span className="text-primary">smarter.</span>
          </Reveal>

          <Reveal as="p" delay={160} className="mt-6 max-w-xl text-lg leading-relaxed text-balance text-muted-foreground sm:text-xl">
            Billing, kitchen, stock and your team in one place.
          </Reveal>

          <Reveal delay={240} className="mt-9 flex w-full flex-col justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row">
            <Button asChild size="lg" className="h-11 rounded-md px-5 text-[15px] shadow-[0_1px_0_rgb(255_255_255/0.2)_inset,0_1px_2px_rgb(29_27_34/0.2)]">
              <a href="#beta">
                Join the beta
                <ArrowRight aria-hidden data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-11 rounded-md px-5 text-[15px]">
              <a href="#product">See the product</a>
            </Button>
          </Reveal>

          {/* Phones show the offer here; wider screens have it in the pill above. */}
          <Reveal as="p" delay={280} className="mt-5 flex items-center gap-2 text-sm text-muted-foreground sm:hidden">
            <span aria-hidden className="size-1.5 rounded-full bg-[var(--coral)]" />
            {BETA_OFFER_SHORT}
          </Reveal>
        </div>

        <Reveal delay={320}>
          <ProductShowcase />
        </Reveal>
      </div>
    </section>
  )
}
