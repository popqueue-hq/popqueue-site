import { BarChart3, Boxes, ChefHat, Mail, Receipt, Users, Wifi } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import { BETA_MAILTO, BETA_OFFER, BETA_START, BRAND_NAME, CONTACT_EMAIL, PUBLIC_LAUNCH } from "@/lib/brand"

// What the owner gets, in outcome words. Say what it does for them, never how it works.
type Feature = { icon: LucideIcon; title: string; text: string }

const FEATURES: Feature[] = [
  { icon: Receipt, title: "Billing", text: "Quick, correct bills with GST, every time." },
  { icon: ChefHat, title: "Kitchen and tables", text: "Service that keeps pace on busy nights." },
  { icon: Boxes, title: "Stock", text: "Know what is low before it runs out." },
  { icon: Users, title: "Team", text: "Attendance and pay, without the paperwork." },
  { icon: BarChart3, title: "Insights", text: "Know how your restaurant is really doing." },
  { icon: Wifi, title: "Always on", text: "Keeps running when the internet doesn't." },
]

function Eyebrow({ children }: { children: string }) {
  return <p className="text-sm font-medium text-primary">{children}</p>
}

export function Product() {
  return (
    <section id="product" className="border-t border-border bg-secondary px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow>Product</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Everything your restaurant runs on, in one place.
          </h2>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="bg-card p-7 sm:p-8">
              <Icon aria-hidden className="size-5 text-primary" strokeWidth={1.75} />
              <h3 className="mt-5 font-medium">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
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

export function JoinBeta() {
  return (
    <section id="beta" className="border-t border-border px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow>Beta</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Be one of the first restaurants on {BRAND_NAME}.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            We are starting with a small group of outlets and working closely with each one.
          </p>

          <div className="mt-9">
            <Button asChild size="lg" className="h-11 rounded-md px-5 text-base">
              <a href={BETA_MAILTO}>
                <Mail aria-hidden data-icon="inline-start" />
                Join the beta
              </a>
            </Button>
            <p className="mt-4 text-sm text-muted-foreground">
              Opens an email to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline underline-offset-4 hover:no-underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>

        <dl className="divide-y divide-border border-y border-border">
          <div className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium">Who it's for</dt>
            <dd className="leading-relaxed text-muted-foreground">{AUDIENCE}</dd>
          </div>
          <div className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium">What you get</dt>
            <dd>
              <ul className="space-y-1.5 leading-relaxed text-muted-foreground">
                {PERKS.map((perk) => (
                  <li key={perk}>{perk}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium">Dates</dt>
            <dd>
              <ul className="space-y-1.5 leading-relaxed">
                {DATES.map(({ when, what }) => (
                  <li key={what} className="grid grid-cols-[8.5rem_1fr] gap-x-3">
                    <span className="tabular-nums">{when}</span>
                    <span className="text-muted-foreground">{what}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-6 self-start sm:h-6 sm:self-auto" />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
            {CONTACT_EMAIL}
          </a>
          <p>© {new Date().getFullYear()} {BRAND_NAME}</p>
        </div>
      </div>
    </footer>
  )
}
