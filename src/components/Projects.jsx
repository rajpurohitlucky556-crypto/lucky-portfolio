import { ExternalLink, Check } from 'lucide-react'
import GithubIcon from './GithubIcon'
import { featuredProject } from '../data/portfolio'

function BrowserFrame({ url, children }) {
  return (
    <div className="overflow-hidden rounded-xl border border-charcoal-600 bg-charcoal-800">
      <div className="flex items-center gap-2 border-b border-charcoal-600 bg-charcoal-700 px-4 py-3">
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span aria-hidden="true" className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded bg-charcoal-600/60 px-3 py-1 text-xs text-offwhite-faint">
          {url}
        </span>
      </div>
      {children}
    </div>
  )
}

export default function Projects() {
  const project = featuredProject

  return (
    <section id="projects" className="scroll-mt-16" aria-label="Projects">
      <div className="reveal mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <span className="section-kicker">Projects</span>
        <h2 className="section-heading">Featured work</h2>

        <div className="mt-12 overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/5 sm:p-10">
          <BrowserFrame url={project.demo}>
            <div className="relative bg-charcoal-950 px-6 py-16 sm:px-10 sm:py-24">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: 'radial-gradient(rgba(232, 230, 225, 0.05) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="relative text-center">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-accent">
                  {project.tagline}
                </p>
                <h3 className="mt-4 font-sans text-4xl font-bold tracking-tight text-offwhite sm:text-5xl">
                  {project.title}
                </h3>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-offwhite-dim sm:text-base">
                  {project.description}
                </p>
              </div>
            </div>
          </BrowserFrame>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-offwhite-faint">
                Features
              </h4>
              <ul className="mt-4 space-y-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-offwhite-dim">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start justify-between gap-6 md:items-stretch">
              <div>
                <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-offwhite-faint">
                  Built with
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-charcoal-600 bg-charcoal-800 px-3 py-1 text-xs font-medium text-offwhite-dim"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-sans text-sm font-semibold text-charcoal-950 transition-colors hover:bg-accent-bright"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-charcoal-600 px-5 py-2.5 font-sans text-sm font-semibold text-offwhite transition-colors hover:border-accent hover:text-accent"
                >
                  <GithubIcon size={15} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
