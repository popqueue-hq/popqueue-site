import {
  Boxes,
  Check,
  ChefHat,
  IndianRupee,
  LayoutGrid,
  Mail,
  MessagesSquare,
  Receipt,
  Sparkles,
  Store,
  ToggleRight,
  Users,
  BarChart3,
  WifiOff,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import { Waitlist } from "@/components/site/waitlist"
import { BETA_MAILTO, BETA_START, BRAND_NAME, CONTACT_EMAIL, PUBLIC_LAUNCH } from "@/lib/brand"

type Pillar = { icon: LucideIcon; title: string; text: string }

const PILLARS: Pillar[] = [
  {
    icon: ChefHat,
    title: "Smooth service",
    text: "The counter, the floor and the kitchen work as one, from the first order to the last bill of the night.",
  },
  {
    icon: IndianRupee,
    title: "Clarity on money",
    text: "Know what your restaurant earned, spent and lost each day, without digging through reports.",
  },
  {
    icon: Sparkles,
    title: "AI that does the work",
    text: `${BRAND_NAME} uses AI to take routine work off the owner's plate and point out what needs attention.`,
  },
  {
    icon: Store,
    title: "Made for India",
    text: "Built around GST, UPI and the way Indian restaurants, cafes and cloud kitchens actually run.",
  },
]

type Feature = { icon: LucideIcon; title: string; text: string }

const FEATURES: Feature[] = [
  { icon: Receipt, title: "Billing with GST", text: "Quick, correct bills with GST worked out for you." },
  { icon: ChefHat, title: "Kitchen screen", text: "Orders reach the kitchen as KOTs the moment they are taken." },
  { icon: LayoutGrid, title: "Tables and QR ordering", text: "See every table, and let guests order from a QR code." },
  { icon: Boxes, title: "Stock and suppliers", text: "Track stock and get an alert when a supplier's price goes up." },
  { icon: Users, title: "Staff and payroll", text: "Attendance and payroll for your whole team in one place." },
  { icon: BarChart3, title: "Reports", text: "Sales, costs and trends for each day and each outlet." },
  { icon: MessagesSquare, title: `Ask ${BRAND_NAME}`, text: "Ask about your restaurant in Hindi or English and get a straight answer." },
  { icon: WifiOff, title: "Works offline", text: "Keep billing when the internet drops; it syncs when it is back." },
]

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium tracking-wide text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
    </div>
  )
}

export function About() {
  return (
    <section id="product" className="px-4 pt-8 pb-16 sm:pt-12 sm:pb-20">
      <SectionHeading eyebrow="What we're building" title="Your restaurant, understood" />
      <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
        {BRAND_NAME} keeps track of everything that happens at the counter, in the kitchen and in your accounts, and makes sense of it for you.
      </p>
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
        {PILLARS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Icon aria-hidden className="size-6 shrink-0 text-primary" />
              <h3 className="text-lg font-medium">{title}</h3>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-5xl">
        <h3 className="text-center text-2xl font-semibold tracking-tight">What's inside</h3>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-lg border border-border bg-card p-5">
              <Icon aria-hidden className="size-5 text-primary" />
              <p className="mt-3 font-medium">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-balance text-muted-foreground">
          <ToggleRight aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
          Every feature can be switched on or off for each outlet, so you use only what you need.
        </p>
      </div>
    </section>
  )
}

type Step = { when: string; title: string; text: string }

const STEPS: Step[] = [
  { when: "Now", title: "Write to us", text: "Send your restaurant's details and we get in touch to plan your setup." },
  { when: BETA_START, title: "Beta starts", text: `${BRAND_NAME} goes live in beta restaurants, on the Essentials plan at no cost.` },
  { when: PUBLIC_LAUNCH, title: "Public launch", text: `${BRAND_NAME} opens to every restaurant.` },
]

const AUDIENCE = ["Restaurants", "Cafés", "Bars", "Cloud kitchens"]

const PERKS = [
  "The Essentials plan free until the public launch",
  "Help setting up your menu, tables and staff",
  "A direct line to the founder on WhatsApp and email",
]

export function JoinBeta() {
  return (
    <section id="beta" className="px-4 pt-8 pb-24 sm:pb-28">
      <div className="mx-auto max-w-5xl rounded-lg border border-border bg-secondary px-5 py-12 sm:px-10 sm:py-14">
        <SectionHeading eyebrow="Join the beta" title="Be one of the first restaurants on PopQueue" />
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-secondary-foreground">
          Beta opens {BETA_START}, and {BRAND_NAME} launches to everyone on {PUBLIC_LAUNCH}. We are starting with a
          small group of outlets across India and working closely with each one.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-medium">Who it's for</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">Food businesses in India, with one outlet or many:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {AUDIENCE.map((item) => (
                <li key={item} className="rounded-md border border-border bg-background px-3 py-1 text-sm">
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-lg font-medium">What you get</h3>
            <ul className="mt-3 space-y-2.5">
              {PERKS.map((perk) => (
                <li key={perk} className="flex gap-2.5 leading-relaxed">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-medium">Timeline</h3>
            <ol className="mt-4 space-y-5">
              {STEPS.map(({ when, title, text }, index) => (
                <li key={title} className="relative flex gap-4">
                  {index < STEPS.length - 1 && (
                    <span aria-hidden className="absolute top-7 bottom-[-1.25rem] left-[0.6875rem] w-px bg-border" />
                  )}
                  <span className="relative mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-primary">{when}</p>
                    <p className="font-medium">{title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-auto pt-7">
              <Button asChild size="lg" className="h-11 w-full rounded-md px-5 text-base">
                <a href={BETA_MAILTO}>
                  <Mail aria-hidden data-icon="inline-start" />
                  Join the beta
                </a>
              </Button>
              <p className="mt-3 text-center text-sm text-muted-foreground">
                Opens an email to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline underline-offset-4 hover:no-underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                asking your restaurant name, city, outlets and phone.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-secondary-foreground">Not ready to join yet? Get an email when we launch.</p>
          <Waitlist id="email-launch-updates" />
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border px-4 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row sm:px-2">
        <p className="flex items-center gap-2">
          <Logo className="h-5 sm:h-5" />
          <span aria-hidden>·</span> Built in India, ready for the world
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
          {CONTACT_EMAIL}
        </a>
        <p>© {new Date().getFullYear()} {BRAND_NAME}</p>
      </div>
    </footer>
  )
}
