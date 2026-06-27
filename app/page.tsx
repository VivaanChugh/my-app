import { Hero } from "@/components/hero"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="max-w-xl mx-auto px-6 py-24">
        <Hero />
        <div className="border-t border-border pt-16 space-y-16">
          <Experience />
          <Projects />
        </div>

        <footer className="pt-16 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © Vivaan Chugh, 2026
          </p>
        </footer>
      </div>
    </main>
  )
}
