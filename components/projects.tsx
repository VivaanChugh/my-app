import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    name: "AI Fitness Tracker",
    description: "Real-time exercise tracking using computer vision. Counts reps automatically through webcam using pose estimation.",
    tech: ["Python", "MediaPipe", "OpenCV"],
    url: "https://github.com/VivaanChugh/",
  },
  {
    name: "Findr",
    description: "Hackathon team matchmaking platform with AI-powered resume parsing to connect developers based on skills and experience.",
    tech: ["React", "Node.js", "OpenAI"],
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
