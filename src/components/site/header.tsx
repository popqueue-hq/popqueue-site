import { Button } from "@/components/ui/button"
import { Logo } from "@/components/site/logo"
import { BRAND_NAME } from "@/lib/brand"

const LINKS = [
  { href: "#product", label: "Product" },
  { href: "#beta", label: "Beta" },
  { href: "#contact", label: "Contact" },
]

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/90 px-5 backdrop-blur-md sm:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6">
        <a href="#top" aria-label={`${BRAND_NAME} home`}>
          <Logo />
        </a>

        <div className="flex items-center gap-8">
          <nav aria-label="Sections" className="hidden items-center gap-7 md:flex">
            {LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <Button asChild className="h-9 rounded-md px-4">
            <a href="#beta">Join the beta</a>
          </Button>
        </div>
      </div>
    </header>
  )
}
