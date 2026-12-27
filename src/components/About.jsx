import { GraduationCap, Code2 } from 'lucide-react'
import { githubUrl } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="scroll-mt-16" aria-label="About me">
      <div className="reveal mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <span className="section-kicker">About</span>
        <h2 className="section-heading">A little about me</h2>

        <div className="mt-10 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4 text-base leading-relaxed text-offwhite-dim sm:text-lg">
            <p>
              I&apos;m Lucky Rajpurohit, a BCA student. What started as
              curiosity about how websites work turned into a real interest in
              building them myself.
            </p>
            <p>
              I&apos;ve spent my time so far on the frontend — writing clean
              HTML and CSS, getting comfortable with JavaScript, and building
              interfaces with React and Tailwind CSS. I use Git and GitHub to
              keep my work organised.
            </p>
            <p>
              Right now I&apos;m learning backend development, so I can
              understand and build the whole picture — not just what users see.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-charcoal-700 bg-charcoal-900 p-6 transition-colors hover:border-accent/50">
              <GraduationCap className="text-accent" size={24} />
              <h3 className="mt-4 font-sans font-semibold text-offwhite">BCA Student</h3>
              <p className="mt-1 text-sm text-offwhite-dim">
                Studying computer applications and building on the side.
              </p>
            </div>
            <div className="rounded-xl border border-charcoal-700 bg-charcoal-900 p-6 transition-colors hover:border-accent/50">
              <Code2 className="text-accent" size={24} />
              <h3 className="mt-4 font-sans font-semibold text-offwhite">Self-taught builder</h3>
              <p className="mt-1 text-sm text-offwhite-dim">
                Learning by making real projects, like{' '}
                <a
                  href="https://pathfind-job-tracker.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                >
                  Pathfind
                </a>
                , and by reading code on{' '}
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
                >
                  GitHub
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
