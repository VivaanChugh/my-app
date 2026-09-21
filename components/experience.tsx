import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const experiences = [
  {
    period: "Fall 2026",
    role: "Software Engineering Intern",
    company: "Wealthsimple",
    url: "https://www.wealthsimple.com/",
    logo: "/wealthsimple_logo.jpeg",
    description: "Data Platform Engineering - Building internal data-platform tooling and infrastructure at Wealthsimple, with a focus on Snowflake, Terraform, and Streamlit. Working on developer infrastructure, access control, and dashboards that help teams understand and operate the data platform.",
  },
  {
    period: "Winter 2026",
    role: "Data Engineering Intern",
    company: "Royal Bank of Canada",
    url: "https://www.rbcroyalbank.com/",
    logo: "/rbc_logo.jpeg",
    description: "Built modular data pipelines with Dagster and gRPC. Reduced deployment overhead by 40% and improved Django portal performance by 35%.",
  },
  {
    period: "Summer 2025",
    role: "Software Engineering Intern",
    company: "State Bank of India (Canada)",
    url: "https://ca.statebank/",
    logo: "/sbicanadabank_logo.jpeg",
    description: "Automated HR reporting with C# and SQL Server, cutting processing time by 60%. Built secure authentication with ASP.NET Identity for 100+ users.",
  },
  {
    period: "Summer 2025",
    role: "Software Engineering Intern",
    company: "KnovaOne",
    url: "https://www.knovaone.com/",
    logo: "/knovaone_logo.jpeg",
    description: "Built document parsing pipelines with OCR and MongoDB. Created a full-stack PDF automation platform, accelerating workflows by 50%.",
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
              <div className="flex items-start gap-3">
                <div className="relative w-10 h-10 flex-shrink-0 mt-0.5">
                  <Image
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    fill
                    className="object-contain"
                  />
                </div>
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
