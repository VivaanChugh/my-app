const projects = [
  { name: "CashFlow Copilot", description: "AI financial forecasting that predicts 30-day cash balances.", tech: "Next.js · FastAPI · PostgreSQL · Prophet", url: "https://github.com/VivaanChugh/" },
  { name: "Real-Time Chat App", description: "Discord-inspired chat with live messaging, channels, and auth.", tech: "Next.js · Node.js · WebSockets · MongoDB", url: "https://github.com/VivaanChugh/chatapp/" },
  { name: "Findr", description: "Hackathon team matching with AI-generated profiles and recommendations.", tech: "React · FastAPI · MongoDB · Gemini", url: "https://github.com/VivaanChugh/Findr" },
]

export function Projects() {
  return (
    <section id="projects" className="content-block projects-block" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <div className="project-list">
        {projects.map((project) => (
          <a key={project.name} className="project-item" href={project.url} target="_blank" rel="noopener noreferrer">
            <strong>{project.name} <span>↗</span></strong>
            <p>{project.description}</p>
            <small>{project.tech}</small>
          </a>
        ))}
      </div>
    </section>
  )
}
