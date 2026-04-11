import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    name: "CashFlow Copilot",
    description:
      "AI-powered financial forecasting platform predicting 30-day balances using time-series models with confidence intervals and actionable insights.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "Prophet"],
    url: "https://github.com/VivaanChugh/",
  },
  {
    name: "Real-Time Chat App",
    description:
      "Discord-style chat platform with real-time messaging, channels, authentication, and responsive UI for desktop and mobile.",
    tech: ["Next.js", "Node.js", "WebSockets", "MongoDB"],
    url: "https://github.com/VivaanChugh/chatapp/",
  },
  {
    name: "Findr",
    description:
      "AI-powered hackathon team matchmaking platform using resume parsing, swipe-based matching, and personalized recommendations.",
    tech: [
      "Python",
      "React.js",
      "FastAPI",
      "MongoDB",
      "Gemini AI",
      "Google Vision API",
      "PyPDF2",
      "OAuth 2.0",
    ],
    url: "https://github.com/VivaanChugh/Findr",
  },
]

export function Projects() {
  return (
    <section className="pb-16">
      <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-8">
        Projects
      </h2>
      <div className="space-y-8">
        {projects.map((project, i) => (
          <div key={i} className="group">
            <Link
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-1 font-medium text-foreground mb-2"
            >
              <span>{project.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
