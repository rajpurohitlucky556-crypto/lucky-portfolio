import { Mail, ArrowUpRight } from 'lucide-react'
import GithubIcon from './GithubIcon'
import { githubUrl, githubUsername } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16" aria-label="Contact">
      <div className="reveal mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="relative overflow-hidden rounded-2xl border border-charcoal-700 bg-charcoal-900 px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative">
            <span className="section-kicker">Contact</span>
            <h2 className="section-heading">Let&apos;s build something</h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-offwhite-dim">
              I&apos;m open to learning opportunities, collaborations and
              interesting conversations. The best way to reach me is on GitHub.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-sans text-sm font-semibold text-charcoal-950 transition-colors hover:bg-accent-bright"
              >
                <GithubIcon size={16} />
                {githubUsername}
              </a>
              <a
                href={`https://github.com/${githubUsername}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-charcoal-600 px-6 py-3 font-sans text-sm font-semibold text-offwhite transition-colors hover:border-accent hover:text-accent"
              >
                <Mail size={16} />
                My repositories
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
