import { ArrowUpRight, BarChart3, Boxes, ChefHat, Mail, Receipt, UserRound, Users } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import { Reveal } from "@/components/site/reveal"
import { ShotImage } from "@/components/site/shot-image"
import { BETA_MAILTO, BETA_OFFER, BETA_START, BRAND_NAME, CONTACT_EMAIL, PUBLIC_LAUNCH } from "@/lib/brand"
import { BILL_SHOT, KITCHEN_SHOT } from "@/lib/product-shots"
import { cn } from "@/lib/utils"

// A small muted label above a section heading.
function Eyebrow({ children, tone = "light" }: { children: string; tone?: "light" | "dark" }) {
  return (
    <p className={cn("flex items-center gap-2 text-sm font-medium", tone === "dark" ? "text-[var(--ink-muted)]" : "text-muted-foreground")}>
      <span aria-hidden className="size-1.5 rounded-full bg-[var(--coral)]" />
      {children}
    </p>
  )
}

// A section heading in two tones: the claim, then a quieter follow-on.
function Heading({ lead, rest, className }: { lead: string; rest?: string; className?: string }) {
  return (
    <h2 className={cn("mt-4 text-[2rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl", className)}>
      {lead}
      {rest && <span className="text-muted-foreground"> {rest}</span>}
    </h2>
  )
}

// What the owner gets, in outcome words of eight or fewer. Say what it does for them, never how it works.
type Feature = { icon: LucideIcon; title: string; text: string }

const SMALL_FEATURES: Feature[] = [
  { icon: Boxes, title: "Stock", text: "Know what is low before it runs out." },
  { icon: Users, title: "Team", text: "Attendance and pay, without the paperwork." },
  { icon: BarChart3, title: "Insights", text: "See how today is really going." },
  { icon: UserRound, title: "Guests", text: "Know your regulars and what they love." },
]

function TileHeader({ icon: Icon, title, text }: Feature) {
  return (
    <div>
      <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background shadow-[0_1px_2px_rgb(29_27_34/0.05)]">
        <Icon aria-hidden className="size-4 text-primary" strokeWidth={1.75} />
      </span>
      <h3 className="mt-5 font-medium tracking-[-0.01em]">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
    </div>
  )
}

function Tile({ className, children, delay }: { className?: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className={cn("relative overflow-hidden rounded-lg border border-border bg-secondary", className)}>
      {children}
    </Reveal>
  )
}

export function Product() {
  return (
    <section id="product" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <Eyebrow>Product</Eyebrow>
          <Heading lead="Everything your restaurant runs on." rest="In one place." />
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-4">
          <Tile className="col-span-2 flex min-h-[380px] flex-col lg:col-span-7 lg:min-h-[420px]">
            <div className="p-7 sm:p-8">
              <TileHeader icon={ChefHat} title="Kitchen and tables" text="Every ticket on time, even on busy nights." />
            </div>
            {/* The board is wider than the tile on purpose: it runs off the right and bottom edges. */}
            <div className="relative mt-auto h-[220px] pl-7 sm:h-[250px] sm:pl-8">
              <div className="absolute top-0 left-7 w-[620px] rounded-tl-md border-t border-l border-border bg-background p-1 shadow-[0_20px_50px_-20px_rgb(74_33_137/0.25)] sm:left-8 sm:w-[720px]">
                <div className="overflow-hidden rounded-tl-sm">
                  <ShotImage shot={KITCHEN_SHOT} sizes="720px" />
                </div>
              </div>
            </div>
          </Tile>

          <Tile delay={80} className="col-span-2 flex min-h-[340px] flex-col lg:col-span-5 lg:min-h-[420px]">
            <div className="p-7 sm:p-8">
              <TileHeader icon={Receipt} title="Billing" text="Quick, correct bills with GST, every time." />
            </div>
            <div className="mt-auto flex justify-center px-7 pb-8 sm:px-8">
              <div className="layer-card w-full max-w-[385px]">
                <ShotImage shot={BILL_SHOT} sizes="385px" />
              </div>
            </div>
          </Tile>

          {SMALL_FEATURES.map((feature, index) => (
            <Tile key={feature.title} delay={60 * index} className="p-5 sm:p-8 lg:col-span-3">
              <TileHeader {...feature} />
            </Tile>
          ))}
        </ul>
      </div>
    </section>
  )
}

// The beta in three steps. Outcomes only: what the restaurant does and gets, not how anything works.
const STEPS = [
  { title: "Tell us about your restaurant", text: "A short chat about your menu, tables and team." },
  { title: "We set it up with you", text: "Your menu, tables and staff, ready before service." },
  { title: `Run service with ${BRAND_NAME}`, text: "Bills, kitchen and stock, from your first day." },
]

export function BetaSteps() {
  return (
    <section id="how" className="border-y border-border bg-secondary px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <Eyebrow>How the beta works</Eyebrow>
          <Heading lead="Up and running in three steps." rest="We do the setup with you." />
        </Reveal>

        <ol className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-0">
          {STEPS.map(({ title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={100 * index}
              className={cn("relative border-t border-input pt-6 lg:pr-8", index > 0 && "lg:pl-8")}
            >
              <span aria-hidden className={cn("absolute -top-[3.5px] left-0 size-1.5 rounded-full bg-primary", index > 0 && "lg:left-8")} />
              <p className="font-mono text-sm text-primary tabular-nums">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.015em]">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

const AUDIENCE = "Restaurants, cafés, bars and cloud kitchens in India, with one outlet or many."

const PERKS = [BETA_OFFER, "Help setting up your menu, tables and staff", "A direct line to the founder"]

const DATES = [
  { when: BETA_START, what: "Beta begins" },
  { when: PUBLIC_LAUNCH, what: "Public launch" },
]

function BetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
      <dt className="text-sm font-medium text-white">{label}</dt>
      <dd className="leading-relaxed text-[var(--ink-muted)]">{children}</dd>
    </div>
  )
}

export function JoinBeta() {
  return (
    <section id="beta" className="px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="beta-panel relative mx-auto grid max-w-6xl gap-12 overflow-hidden rounded-xl bg-[var(--ink)] p-7 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
        <div className="relative">
          <Eyebrow tone="dark">Beta</Eyebrow>
          <Heading lead={`Be one of the first restaurants on ${BRAND_NAME}.`} className="text-white sm:text-[2.75rem]" />
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[var(--ink-muted)]">
            We are starting with a small group of outlets and working closely with each one.
          </p>

          <div className="mt-9">
            <Button asChild size="lg" className="h-11 rounded-md bg-white px-5 text-[15px] text-[var(--ink)] hover:bg-[var(--cream)] focus-visible:ring-white/60">
              <a href={BETA_MAILTO}>
                <Mail aria-hidden data-icon="inline-start" />
                Join the beta
              </a>
            </Button>
            <p className="mt-4 text-sm text-[var(--ink-muted)]">
              Opens an email to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>

        <dl className="relative divide-y divide-white/10 border-y border-white/10 self-start">
          <BetaRow label="Who it's for">{AUDIENCE}</BetaRow>
          <BetaRow label="What you get">
            <ul className="space-y-1.5">
              {PERKS.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </BetaRow>
          <BetaRow label="Dates">
            <ul className="space-y-1.5">
              {DATES.map(({ when, what }) => (
                <li key={what} className="grid grid-cols-[8.5rem_1fr] gap-x-3">
                  <span className="text-white tabular-nums">{when}</span>
                  <span>{what}</span>
                </li>
              ))}
            </ul>
          </BetaRow>
        </dl>
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-6 self-start sm:h-6 sm:self-auto" />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1 hover:text-foreground">
            {CONTACT_EMAIL}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}
          </p>
        </div>
      </div>
    </footer>
  )
}
