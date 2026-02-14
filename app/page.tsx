import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Installation } from "@/components/installation"
import { CodeExample } from "@/components/code-example"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
      <Installation />
      <CodeExample />
      <Footer />
    </main>
  )
}
