// ─────────────────────────────────────────────────────────────
//  ⭐ SINGLE SOURCE OF TRUTH — edit everything about the site here
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Gourav Patidar',
  firstName: 'Gourav',
  role: 'Frontend Engineer',
  initials: 'GP',
  location: 'Indore, Madhya Pradesh, India',
  email: 'gouravpatidar9960@gmail.com',
  linkedin: 'https://linkedin.com/in/gourav-patidar-b85981231',
  github: 'https://github.com/gourav-patidar',
  resumeUrl: '/Gourav_Patidar_Resume.pdf',
  tagline: 'React.js · Vue.js · JavaScript · Python',
  // Roles cycled by the typewriter in the hero
  roles: [
    'Frontend Engineer',
    'React.js Developer',
    'Vue.js Developer',
    'UI Component Builder',
    'AI-Assisted Developer',
  ],
  lead:
    'I build responsive, scalable web applications and admin dashboards with React.js and Vue.js — turning designs and APIs into fast, production-ready interfaces.',
}

export const stats = [
  { value: 1, suffix: '+', label: 'Years Experience' },
  { value: 3, suffix: '+', label: 'Platforms Shipped' },
  { value: 6, suffix: '+', label: 'Core Technologies' },
  { value: 100, suffix: '%', label: 'Responsive Builds' },
]

export const about = {
  body: [
    'I’m a Frontend Engineer with 1+ year of experience building responsive, scalable web applications using React.js, Vue.js, JavaScript, HTML5, CSS3, and Bootstrap. I focus on developing reusable UI components, integrating REST APIs, and optimizing application performance for production.',
    'Currently at GammaStack, I build and maintain web applications and admin dashboards, collaborating closely with backend and QA teams to ship production-ready features. I lean heavily on AI-assisted development tools — the Claude Code CLI and GitHub Copilot — to accelerate coding, debugging, and code review.',
  ],
  facts: [
    { label: 'Location', value: 'Indore, MP, India' },
    { label: 'Currently', value: 'Solution Engineer @ GammaStack' },
    { label: 'Focus', value: 'Frontend · UI Components · REST APIs' },
    { label: 'Reachable at', value: 'gouravpatidar9960@gmail.com' },
  ],
}

export const stack = [
  {
    group: 'Frontend',
    items: ['React.js', 'Vue.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    group: 'Languages',
    items: ['JavaScript', 'Python'],
  },
  {
    group: 'Tools & Platforms',
    items: ['Git', 'GitLab', 'VS Code'],
  },
  {
    group: 'AI-Assisted Development',
    items: ['Claude Code (CLI)', 'GitHub Copilot', 'ChatGPT'],
  },
  {
    group: 'Core Competencies',
    items: [
      'REST API Integration',
      'Responsive UI',
      'Component Architecture',
      'Frontend Optimization',
      'Debugging',
    ],
  },
]

export const projects = [
  {
    title: 'React.js iGaming Platform',
    path: 'gammastack · react',
    thumb: 'a',
    desc:
      'Built frontend modules, reusable components, responsive layouts, and admin dashboard functionality for a production iGaming platform. Integrated REST APIs into dynamic, data-driven workflows.',
    tags: ['React.js', 'JavaScript', 'REST API', 'Admin Dashboard'],
    links: {},
  },
  {
    title: 'Vue.js iGaming Platform',
    path: 'gammastack · vue',
    thumb: 'b',
    desc:
      'Developed scalable frontend modules, integrated APIs, and improved maintainability and user experience across a large Vue.js codebase with cross-browser compatibility.',
    tags: ['Vue.js', 'JavaScript', 'REST API', 'UX'],
    links: {},
  },
  {
    title: 'Support Ticket Management System',
    path: 'personal project',
    thumb: 'c',
    desc:
      'A ticket management app for creating, assigning, tracking, and resolving support requests. Implemented role-based access control for Admin, Agent, and User roles with a responsive UI and full ticket lifecycle APIs.',
    tags: ['React.js', 'RBAC', 'REST API', 'Responsive UI'],
    links: {},
  },
]

export const experience = [
  {
    hash: 'gs2025',
    period: 'Mar 2025 — Present',
    role: 'Solution Engineer (Frontend Development)',
    org: '@ GammaStack',
    points: [
      'Developed and maintained web applications and admin dashboards using React.js and Vue.js.',
      'Built reusable, responsive UI components ensuring cross-device and cross-browser compatibility.',
      'Integrated REST APIs and implemented dynamic, data-driven frontend workflows.',
      'Collaborated with backend engineers and QA teams to deliver production-ready features.',
      'Used the Claude Code CLI and GitHub Copilot for AI-assisted coding, debugging, and faster delivery.',
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    org: 'Medicaps University, Indore',
    period: '2025',
    detail: 'CGPA: 7.78',
  },
]

// Lines typed out by the hero terminal widget
export const terminalLines = [
  { prompt: true, text: 'whoami' },
  { text: 'gourav_patidar → frontend engineer' },
  { prompt: true, text: 'cat stack.txt' },
  { text: 'react · vue · javascript · python' },
  { prompt: true, text: 'echo $currently' },
  { text: 'building dashboards @ gammastack' },
  { prompt: true, text: 'status --available', blink: true },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
