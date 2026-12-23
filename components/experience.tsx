const experiences = [
  { period: "Fall 2026", role: "Software Engineering Intern", company: "Wealthsimple", url: "https://www.wealthsimple.com/", logo: "/wealthsimple_logo.jpeg", tone: "wealthsimple", description: "Data platform tooling, infrastructure, and developer experience." },
  { period: "Winter 2026", role: "Data Engineering Intern", company: "Royal Bank of Canada", url: "https://www.rbcroyalbank.com/", logo: "https://www.google.com/s2/favicons?domain=rbcroyalbank.com&sz=128", description: "Modular pipelines with Dagster and gRPC; better deployments and faster internal tools." },
  { period: "Summer 2025", role: "Software Engineering Intern", company: "State Bank of India (Canada)", url: "https://ca.statebank/", logo: "/sbicanadabank_logo.jpeg", tone: "sbi", description: "Reporting automation and secure workflows for internal teams." },
  { period: "Summer 2025", role: "Software Engineering Intern", company: "KnovaOne", url: "https://www.knovaone.com/", logo: "/knovaone_logo.jpeg", tone: "knovaone", description: "OCR document pipelines and PDF workflow automation." },
]

export function Experience() {
  return (
    <section id="experience" className="content-block" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <div className="experience-list">
        {experiences.map((exp) => (
          <a className="experience-item" key={`${exp.company}-${exp.period}`} href={exp.url} target="_blank" rel="noopener noreferrer">
            <span className={`company-logo ${exp.tone ?? ""}`}><img src={exp.logo} alt={`${exp.company} logo`} /></span>
            <span className="experience-copy"><strong>{exp.company}</strong><b>{exp.role} · {exp.period}</b><small>{exp.description}</small></span>
          </a>
        ))}
      </div>
    </section>
  )
}
