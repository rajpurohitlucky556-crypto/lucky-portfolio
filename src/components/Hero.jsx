import { ArrowRight } from 'lucide-react'
import GithubIcon from './GithubIcon'
import { githubUrl } from '../data/portfolio'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16"
      aria-label="Introduction"
    >
      {/* dotted pattern + accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(232, 230, 225, 0.07) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6 sm:pt-28 sm:pb-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-medium tracking-wide text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Aspiring Full-Stack Developer
        </span>

        <h1 className="mt-8 max-w-4xl font-sans text-5xl font-bold leading-[1.08] tracking-tight text-offwhite sm:text-6xl lg:text-7xl">
          Hi, I&apos;m Lucky.
          <br />
          I build things
          <br />
          for the <span className="text-accent">web</span>.
        </h1>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-offwhite-dim sm:text-lg">
          I&apos;m a BCA student learning web development. I started with
          frontend — HTML, CSS, JavaScript and React — and I&apos;m now working
          toward becoming a full-stack developer.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-sans text-sm font-semibold text-charcoal-950 transition-colors hover:bg-accent-bright"
          >
            View Projects
            <ArrowRight size={16} />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-charcoal-600 px-6 py-3 font-sans text-sm font-semibold text-offwhite transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon size={16} />
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
