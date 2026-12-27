// All portfolio content lives here so new skills and projects can be
// added later without touching any component code.

export const skills = {
  'Frontend': [
    { name: 'HTML', icon: 'Code2' },
    { name: 'CSS', icon: 'Palette' },
    { name: 'JavaScript', icon: 'Braces' },
    { name: 'React', icon: 'Atom' },
    { name: 'Tailwind CSS', icon: 'Wind' },
  ],
  'Tools': [
    { name: 'Git', icon: 'GitBranch' },
    { name: 'GitHub', icon: 'GithubIcon' },
    { name: 'Vite', icon: 'Zap' },
    { name: 'VS Code', icon: 'Terminal' },
  ],
  'Currently Learning': [
    { name: 'Node.js', icon: 'Server' },
    { name: 'REST APIs', icon: 'Globe' },
    { name: 'Databases', icon: 'Database' },
  ],
}

export const featuredProject = {
  title: 'Pathfind',
  tagline: 'Job application tracker',
  description:
    'A clean, focused tool for keeping track of job applications — from first application to final decision, all in one dashboard.',
  features: [
    'Add, edit and delete applications',
    'Dashboard statistics at a glance',
    'Form validation on every entry',
    'Data saved locally, survives refresh',
  ],
  tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'localStorage'],
  demo: 'https://pathfind-job-tracker.vercel.app',
  repo: 'https://github.com/rajpurohitlucky556-crypto',
}

export const journey = [
  {
    title: 'Started my BCA degree',
    description:
      'Began my Bachelor of Computer Applications, which is where my interest in building things for the web took off.',
  },
  {
    title: 'Learned frontend development',
    description:
      'Went deep on HTML, CSS and JavaScript, then picked up React and Tailwind CSS to build real interfaces.',
  },
  {
    title: 'Built and deployed Pathfind',
    description:
      'Shipped my first real project — a job application tracker, live on the web and used to track my own applications.',
  },
  {
    title: 'Next: backend development',
    description:
      'Currently learning how the server side works — APIs and databases — so I can build complete full-stack apps.',
  },
]

export const githubUsername = 'rajpurohitlucky556-crypto'
export const githubUrl = `https://github.com/${githubUsername}`
export const githubProfileUrl = `https://github.com/${githubUsername}`
