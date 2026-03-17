import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const experiences = [
  {
    period: "Winter 2026",
    role: "Data Engineering Intern",
    company: "RBC",
    url: "https://www.rbcroyalbank.com/",
    description: "Currently working on data engineering projects in the financial sector, focusing on building scalable data pipelines and optimizing data workflows for improved efficiency.",
  },
  {
    period: "Summer 2025",
    role: "Software Engineering Intern",
    company: "State Bank of India",
    url: "https://ca.statebank/",
    description: "Built internal automation tools that reduced manual processing time by 60%. Worked on backend systems handling financial data pipelines.",
  },
  {
    period: "Summer 2025",
    role: "Software Engineering Intern",
    company: "KnovaOne",
    url: "https://www.knovaone.com/",
    description: "Developed document parsing pipelines and a PDF automation platform for enterprise clients.",
  },
]

export function Experience() {
  return (
    <section className="pb-16">
      <h2 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-8">
        Experience
      </h2>
      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <div key={i} className="group">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <Link
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center gap-1 font-medium text-foreground"
                >
                  <span>{exp.role}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
                </Link>
                <p className="text-sm text-muted-foreground">{exp.company}</p>
              </div>
              <span className="text-sm text-muted-foreground shrink-0">
                {exp.period}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
