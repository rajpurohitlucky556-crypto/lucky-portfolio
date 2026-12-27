import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClasses =
    'rounded px-3 py-2 text-sm font-medium text-offwhite-dim transition-colors hover:text-accent'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-charcoal-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a href="#top" className="font-sans text-xl font-bold tracking-tight text-offwhite">
          Lucky<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClasses}>
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="rounded p-2 text-offwhite md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-charcoal-950/95 px-4 pb-4 pt-2 backdrop-blur-md md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded px-3 py-2 text-sm font-medium text-offwhite-dim transition-colors hover:bg-charcoal-800 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
