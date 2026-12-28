import { Ask } from "@/components/ask"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects"

export default function Home() {
  return (
    <main className="portfolio-layout">
      <header className="site-header">
        <a className="site-name" href="#home">Vivaan Chugh <span>·</span> Software Engineer</a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#ask">Ask</a>
        </nav>
      </header>
      <section id="home" className="main-content">
        <Hero />
        <div className="work-grid">
          <Experience />
          <Projects />
        </div>
        <Ask />
        <footer><span>© 2026 Vivaan Chugh</span><span>Waterloo, ON</span><a href="mailto:vchugh@uwaterloo.ca">vchugh@uwaterloo.ca</a></footer>
      </section>
    </main>
  )
}
