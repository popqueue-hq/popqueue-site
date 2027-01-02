import { Header } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { BetaSteps, Footer, JoinBeta, Product } from "@/components/site/sections"

export default function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Product />
        <BetaSteps />
        <JoinBeta />
      </main>
      <Footer />
    </div>
  )
}
