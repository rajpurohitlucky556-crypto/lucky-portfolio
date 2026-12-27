import GithubIcon from './GithubIcon'
import { githubUrl } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="font-sans text-lg font-bold text-offwhite">
          Lucky<span className="text-accent">.</span>
        </p>
        <p className="text-sm text-offwhite-faint">
          Built with React and Tailwind CSS by Lucky Rajpurohit.
        </p>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
          className="rounded p-2 text-offwhite-dim transition-colors hover:text-accent"
        >
          <GithubIcon size={20} />
        </a>
      </div>
    </footer>
  )
}
