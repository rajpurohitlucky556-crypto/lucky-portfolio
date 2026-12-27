import {
  Code2,
  Palette,
  Braces,
  Atom,
  Wind,
  GitBranch,
  Zap,
  Terminal,
  Server,
  Globe,
  Database,
} from 'lucide-react'
import GithubIcon from './GithubIcon'
import { skills } from '../data/portfolio'

const icons = {
  Code2,
  Palette,
  Braces,
  Atom,
  Wind,
  GitBranch,
  Zap,
  Terminal,
  Server,
  Globe,
  Database,
  GithubIcon,
}

function SkillCard({ name, icon }) {
  const Icon = icons[icon] || Code2
  return (
    <div className="group flex items-center gap-3 rounded-lg border border-charcoal-700 bg-charcoal-900 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-lg hover:shadow-accent/5">
      <Icon size={18} className="shrink-0 text-accent" />
      <span className="text-sm font-medium text-offwhite">{name}</span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16" aria-label="Skills">
      <div className="reveal mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <span className="section-kicker">Skills</span>
        <h2 className="section-heading">What I work with</h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div
              key={group}
              className="rounded-xl border border-charcoal-700 bg-charcoal-900 p-6 transition-colors hover:border-accent/50"
            >
              <h3 className="font-sans text-lg font-semibold text-offwhite">{group}</h3>
              <div className="mt-5 grid gap-3">
                {items.map((skill) => (
                  <SkillCard key={skill.name} name={skill.name} icon={skill.icon} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
