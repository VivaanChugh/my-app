import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export function Hero() {
  return (
    <section className="pb-20">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground mb-4">
        Vivaan Chugh
      </h1>
      <p className="text-lg text-muted-foreground mb-2">
        Computer Engineering @ University of Waterloo
      </p>
      <p className="text-muted-foreground leading-relaxed max-w-lg mb-8">
        I build software that scales. Interested in data systems, backend infrastructure, and making things fast.
      </p>

      <div className="flex items-center gap-6">
        <Link
          href="https://github.com/VivaanChugh"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1 text-sm text-foreground"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
        </Link>
        <Link
          href="https://linkedin.com/in/vivaan-chugh"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1 text-sm text-foreground"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
        </Link>
        <Link
          href="https://vivaanchugh.me"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-1 text-sm text-foreground"
        >
          <span>Website</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
        </Link>
        <Link
          href="mailto:vchugh@uwaterloo.ca"
          className="group relative inline-flex items-center gap-1 text-sm text-foreground"
        >
          <span>Email</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground transition-all duration-300 group-hover:w-full" />
        </Link>
      </div>
    </section>
  )
}
