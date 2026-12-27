# Project memory

## Product intent & audience

- Personal portfolio for Lucky Rajpurohit, aspiring full-stack developer; BCA student, frontend-focused, currently learning backend (must not claim backend expertise).
- Audience: recruiters, hiring managers, peers; site must feel like a real developer portfolio, not a generic template.
- Strict honesty rules: no fake projects, testimonials, stats, clients, or experience; no lorem ipsum; no invented contact details (e.g. placeholder email was removed during build).

## Brand personality & voice

- Honest, grounded, editorial; confident but not overstated ("aspiring", "learning" framing).
- Logo: "Lucky." — short, personal, minimal.

## Visual design & UX direction

- Dark charcoal background, off-white text, single strong accent (green chosen in implementation); avoid purple-blue gradients.
- Hero: subtle dotted/grid pattern, soft accent glow, large bold editorial typography, generous spacing, clear hierarchy; badge "Aspiring Full-Stack Developer" + View Projects and GitHub buttons.
- Sticky navbar with blurred background, smooth-scroll links, working mobile hamburger menu.
- Cards lift slightly on hover with accent border; sections use gentle fade-up reveals via IntersectionObserver/CSS only (no animation libraries).
- Skills grouped into Frontend / Tools / Currently Learning (Node.js, REST APIs, Databases marked as learning).
- Pathfind rendered as one large featured card in a browser-style frame with fake address bar showing the demo URL, feature list, tech tags, Live Demo + GitHub buttons.
- Pathfind demo: https://pathfind-job-tracker.vercel.app; repo tied to GitHub username rajpurohitlucky556-crypto.
- Accessibility: semantic HTML, alt text, visible focus states, page title + meta description; fully responsive.
- lucide-react for icons; brand logos no longer ship in it, so a tiny shared custom GitHub mark component was added.

## Decisions, constraints & rationale

- Stack: Vite + React + JavaScript (not TypeScript), Tailwind CSS, no backend, no heavy animation libraries.
- Component structure: Navbar, Hero, About, Skills, Projects, Journey, Contact, Footer.
- Skills, project, and timeline content live in a separate data file so future backend skills/projects can be added without redesign.
- Journey timeline limited to exactly four real steps: BCA student → learning frontend → built and deployed Pathfind → next: backend development (with "Now" badge).
- Contact section is backend-less (no form); email omitted since address unknown — easy to add later.
- Code kept clean and beginner-readable, not over-engineered.

## Open questions & assumptions

- Lucky's real email address not yet provided — contact section currently links to GitHub only.
- Accent green was an implementation choice; user may want a different accent colour.
- Only one project so far; site is structured for adding more later.