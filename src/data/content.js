// Single source of truth for every fact on the site.
// Sourced from the latest résumé (Nov 2026) and the previous portfolio copy.
// Edit here — components only render what is in this file.

export const person = {
  name: 'Kayithoju Pravarakya',
  first: 'Kayithoju',
  last: 'Pravarakya',
  role: 'Software & AI Engineer',
  location: 'Hyderabad, India',
  status: 'Open to Summer 2027 internships',
  summary:
    'I build software that works for real people on real devices — concurrent systems written from first principles, real-time pipelines from the edge to the browser, and AI products shipped to live users.',
  // Drop your photo at /public/portrait.jpg (portrait orientation, ~1200×1500).
  // Set to null to use the typographic fallback.
  portrait: '/portrait.jpg',
  portraitAlt: 'Portrait of Kayithoju Pravarakya',
}

export const contact = {
  email: 'pravarakyakayithoju2007@gmail.com',
  linkedin: 'https://linkedin.com/in/pravarakyakayithoju',
  github: 'https://github.com/pravarakyakayithoju',
  leetcode: 'https://leetcode.com/u/pravarakya/',
  resume: '/resume.pdf',
}

export const stats = [
  { value: 9.86, decimals: 2, suffix: '/10', label: 'CGPA · BITS Pilani' },
  { value: 500, decimals: 0, suffix: '+', label: 'DSA problems solved' },
  { value: 2, decimals: 0, suffix: '', label: 'Degrees, concurrently' },
  { value: 1, decimals: 0, suffix: '', label: 'Peer-reviewed paper' },
]

export const projects = [
  {
    id: 'skillforge',
    no: '01',
    kicker: 'Generative AI · Full-stack',
    title: 'SkillForge',
    subtitle: 'An AI interview platform, live in production',
    live: 'https://skillforge-6w8v.onrender.com/',
    repo: 'https://github.com/pravarakyakayithoju/SkillForge',
    problem:
      'A résumé lists skills; it doesn’t prove them. Candidates needed a guided way to demonstrate what they can actually do.',
    built:
      'A Next.js / React / TypeScript app that parses an uploaded résumé, prompts GPT-4o to generate a personalised assessment, and walks the candidate through three stages — live coding in an in-browser editor, an adaptive multi-step question flow, and a logic-explanation round — with automated scoring.',
    role:
      'Designed and deployed it end to end. Wired GPT-4o through API routes with error handling at every stage, so a failed step never breaks a session, and managed the PostgreSQL schema with versioned migrations.',
    stack: ['Next.js 14', 'React', 'TypeScript', 'GPT-4o', 'PostgreSQL', 'Supabase', 'Monaco'],
  },
  {
    id: 'scheduler',
    no: '02',
    kicker: 'Concurrency · Systems',
    title: 'Multi-Threaded Job Scheduler',
    subtitle: 'Core Java primitives. No ExecutorService.',
    repo: 'https://github.com/pravarakyakayithoju/jobscheduler',
    problem:
      'Thread pools are usually imported, not understood. I wanted to build one from the primitives up and make it correct under contention.',
    built:
      'An object-oriented scheduler with a fixed worker pool, a thread-safe priority queue, delayed tasks and graceful shutdown.',
    role:
      'Found and fixed a race condition that was corrupting task order, replaced busy-waiting with wait()/notify() blocking so idle workers sleep, and unit-tested the concurrent edge cases.',
    stack: ['Java', 'Multithreading', 'synchronized', 'wait / notify', 'PriorityQueue', 'Unit testing'],
  },
  {
    id: 'drowsiness',
    no: '03',
    kicker: 'Real-time · Distributed · Published',
    title: 'Driver Drowsiness Detection',
    subtitle: 'From a Raspberry Pi on the dashboard to a live web console',
    repo: 'https://github.com/pravarakyakayithoju/driverdashboard',
    paper: {
      label: 'JIIS · Vol. 11, Issue 3 · 2026',
      url: 'https://matjournals.net/engineering/index.php/JIIS/article/view/4048',
    },
    problem:
      'Drivers and their emergency contacts need to know — at a glance and in real time — when attention is slipping.',
    built:
      'A Raspberry Pi runs computer vision (OpenCV, Eye Aspect Ratio) and streams events over WebSockets to a Flask / Socket.IO back end. The dashboard shows live EAR readings, alert history, contact management and an audio SOS trigger.',
    role:
      'Diagnosed lagging and dropped alerts during long runs — Pi events were outpacing the back end — and fixed it with throttling. Lead author of the peer-reviewed paper on the system.',
    stack: ['Python', 'OpenCV', 'Flask', 'Socket.IO', 'WebSockets', 'Raspberry Pi', 'JavaScript'],
  },
  {
    id: 'ipl',
    no: '04',
    kicker: 'Machine Learning · Data',
    title: 'IPL Win Probability Engine',
    subtitle: 'From a coin flip to 0.88 ROC-AUC',
    repo: 'https://github.com/pravarakyakayithoju/ipl-win-prediction',
    // Told as a three-beat horizontal story.
    beats: [
      {
        figure: '51%',
        label: 'The coin flip',
        text: 'Pre-match features over 260,000+ ball-by-ball records predicted the winner 51% of the time. The signal simply wasn’t there.',
      },
      {
        figure: 'RRR',
        label: 'The diagnosis',
        text: 'Re-engineered features around in-game state — required run rate and a pressure index — so the model reads the match as it unfolds.',
      },
      {
        figure: '79.1%',
        label: 'The result',
        text: '79.1% accuracy and 0.88 ROC-AUC, validated with 5-fold cross-validation.',
      },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Feature engineering', 'Cross-validation'],
  },
]

export const experience = [
  {
    role: 'Data Analyst Intern',
    org: 'Bluestock',
    where: 'Remote',
    when: 'Apr — May 2026',
    points: [
      'Analysed 50,000+ records with Python and SQL and presented the findings to stakeholders through Power BI dashboards used for business decisions.',
    ],
  },
  {
    role: 'Software Development Engineer Intern',
    org: 'Bluestock',
    where: 'Remote',
    when: 'Feb — Mar 2026',
    points: [
      'Sole developer of a production Progressive Web App (React 19, TypeScript, Vite) — turned requirements into a scoped plan with my manager, then designed, built, tested and launched it to live users on Vercel.',
      'Built a responsive, mobile-first interface with Tailwind CSS and Framer Motion, tested across phones and desktops.',
      'Made it offline-first with IndexedDB so users keep working through network drops, backed by serverless REST APIs on PostgreSQL (Neon) with Firebase Authentication.',
    ],
  },
]

export const education = [
  { degree: 'B.S. Data Science & Artificial Intelligence', school: 'BITS Pilani', when: '2025 — Present', score: '9.86', unit: 'CGPA' },
  { degree: 'B.Tech Computer Science (AI & ML)', school: 'CMR College of Engineering & Technology', when: '2024 — 2028', score: '8.78', unit: 'CGPA' },
  { degree: 'Intermediate (TSBIE)', school: 'Board of Intermediate Education, Telangana', when: '2024', score: '97.2%', unit: 'Score' },
]

export const skills = [
  {
    group: 'Front end',
    note: 'Interfaces people use on real devices',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'PWAs'],
    seen: 'SkillForge · Bluestock PWA',
  },
  {
    group: 'Systems & languages',
    note: 'How it works beneath the framework',
    items: ['Java', 'C', 'Python', 'SQL', 'Multithreading', 'Object-oriented design', 'Data structures & algorithms'],
    seen: 'Job Scheduler',
  },
  {
    group: 'Back end & data',
    note: 'The services behind the screen',
    items: ['REST APIs', 'Node.js', 'Flask', 'WebSockets', 'PostgreSQL', 'MySQL', 'Firebase', 'IndexedDB'],
    seen: 'Drowsiness Detection · Bluestock PWA',
  },
  {
    group: 'AI & machine learning',
    note: 'Models that leave the notebook',
    items: ['GPT-4o / LLM APIs', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Feature engineering', 'Cross-validation'],
    seen: 'SkillForge · IPL Engine',
  },
  {
    group: 'Practice & tools',
    note: 'How the work gets shipped',
    items: ['Responsive & mobile-first design', 'Accessibility', 'Unit testing', 'Full SDLC', 'Agile', 'Git', 'Vercel', 'Power BI'],
    seen: 'Everywhere',
  },
]

export const recognition = [
  { tag: 'Publication', title: 'Lead author, peer-reviewed paper', detail: 'Driver drowsiness detection system — JIIS, Vol. 11, Issue 3, 2026', url: 'https://matjournals.net/engineering/index.php/JIIS/article/view/4048' },
  { tag: 'Selection', title: 'McKinsey Forward', detail: 'Selected for the competitive global programme in structured problem solving, teamwork and client communication' },
  { tag: 'Practice', title: '500+ DSA problems', detail: 'Solved on LeetCode', url: 'https://leetcode.com/u/pravarakya/' },
  { tag: 'Certification', title: 'Python & AI / ML', detail: 'freeCodeCamp Python · HackerRank Python (verified) · IBM AI and ML' },
]
