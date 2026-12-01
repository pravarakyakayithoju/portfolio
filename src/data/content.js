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
  portrait: null,
  portraitAlt: 'Portrait of Kayithoju Pravarakya',
}

export const contact = {
  email: 'pravarakyakayithoju2007@gmail.com',
  linkedin: 'https://linkedin.com/in/pravarakyakayithoju',
  github: 'https://github.com/pravarakyakayithoju',
  leetcode: 'https://leetcode.com/u/pravarakya/',
  resume: '/resume.pdf',
}

// The three kinds of work. Visitors can filter the site by one of these
// (also via a shareable link: /?for=sde, /?for=ml, /?for=data).
export const tracks = [
  { id: 'sde', short: 'SDE', label: 'Software engineering', blurb: 'Systems written from first principles, full-stack products, and the services behind them.' },
  { id: 'ml', short: 'ML', label: 'Machine learning & AI', blurb: 'Models, LLM systems and experiments — with the checks that show whether the numbers hold up.' },
  { id: 'data', short: 'Data', label: 'Data & analytics', blurb: 'Cleaning, SQL modelling and dashboards that turn raw tables into decisions.' },
]

export const stats = [
  { value: 9.86, decimals: 2, suffix: '/10', label: 'CGPA · BITS Pilani' },
  { value: 500, decimals: 0, suffix: '+', label: 'DSA problems solved' },
  { value: 2, decimals: 0, suffix: '', label: 'Degrees, concurrently' },
  { value: 1, decimals: 0, suffix: '', label: 'Peer-reviewed paper' },
]

export const projects = [
  {
    id: 'skillforge',
    track: 'sde',
    also: ['ml'],
    figure: '3',
    figureLabel: 'assessment stages, scored by GPT-4o',
    summary: 'An AI interview platform: parses a résumé, has GPT-4o generate a personalised assessment, and runs live coding, adaptive questions and a logic round with automated scoring.',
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
    track: 'sde',
    also: [],
    figure: '0',
    figureLabel: 'ExecutorService — the pool is built from core primitives',
    summary: 'A Java scheduler with a fixed worker pool, thread-safe priority queue, delayed tasks and graceful shutdown; fixed a race condition and replaced busy-waiting with wait()/notify().',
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
    track: 'sde',
    also: ['ml'],
    figure: 'JIIS',
    figureLabel: 'peer-reviewed paper, lead author (2026)',
    summary: 'A Raspberry Pi runs OpenCV eye-aspect-ratio detection and streams alerts over WebSockets to a Flask / Socket.IO dashboard; throttling fixed dropped alerts on long runs.',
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
    track: 'ml',
    also: ['data'],
    figure: '0.875',
    figureLabel: 'ROC-AUC, up from a 51% coin flip before match-state features',
    summary: 'Live win probability from 260,000+ ball-by-ball records. Re-engineering features around in-game state took a 51% baseline to 79.1% accuracy.',
    kicker: 'Machine Learning · Data',
    title: 'IPL Win Probability Engine',
    subtitle: 'From a coin flip to 0.875 ROC-AUC',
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
        text: '79.1% accuracy and 0.875 ROC-AUC under 5-fold cross-validation, with SHAP confirming required run rate as the main driver.',
      },
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Feature engineering', 'Cross-validation'],
  },
]

// Data flagship — told as an editorial case study with the real dashboard.
export const dataFeature = {
  id: 'ecommerce',
  track: 'data',
  also: [],
  kicker: 'Data · SQL · Power BI',
  title: 'E-Commerce Sales Analytics',
  subtitle: '99,441 orders, six tables, one dashboard',
  repo: 'https://github.com/pravarakyakayithoju/ECommerce-Sales-Analytics-Dashboard',
  image: '/work/ecommerce-2.webp',
  imageAlt: 'Power BI dashboard page: customer and delivery analysis for the Olist e-commerce dataset',
  figure: '99,441',
  figureLabel: 'orders across 6 related tables',
  summary: 'Olist’s marketplace data modelled in MySQL, queried with 14 SQL analyses and presented as a two-page Power BI dashboard.',
  problem: 'Olist’s public marketplace data spreads 99,441 orders across six related tables. Revenue, delivery and payment questions only make sense once they’re joined correctly.',
  built: 'Cleaned the tables in Python, modelled them in MySQL with five relationships, wrote 14 analytical SQL queries and built a two-page Power BI dashboard covering sales, customers and delivery.',
  findings: '88.28% of orders arrive before the estimated date and delivery averages 12.09 days. São Paulo leads on orders and revenue, and single-instalment payments bring in the most revenue.',
  notes: ['88.28% of orders arrive early', 'Avg delivery: 12.09 days', 'SP leads orders and revenue'],
  stack: ['Python', 'pandas', 'MySQL', 'SQL', 'Power BI', 'DAX'],
}

// Shorter entries. `track` is where a project lives; `also` lists other tracks it appears under when filtered.
export const moreWork = [
  {
    id: 'bits-grading',
    track: 'sde',
    also: [],
    kicker: 'Front end · Challenge',
    title: 'BITS Advanced Grading Console',
    figure: '13',
    figureLabel: 'bugs fixed in the original prototype',
    summary: 'For the BITS Digital CodeForge V1.0 challenge: fixed 13 bugs in a buggy grading prototype (including CSV formula injection), then added relative grading, a live student preview, NC handling and upload validation.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Excel parsing'],
    repo: 'https://github.com/pravarakyakayithoju/bits-grading-console',
  },
  {
    id: 'fde-assistant',
    track: 'ml',
    also: ['sde'],
    kicker: 'LLM · RAG · Agents',
    title: 'FDE Support Assistant',
    figure: '0%',
    figureLabel: 'hallucination rate on a 30-question eval',
    summary: 'A RAG + tool-using agent that answers from an organisation’s documents with citations, looks up records and raises tickets. Contextual chunks and hybrid search (pgvector + full-text, RRF) took early accuracy from 60% to 100%; full eval: 86.7% accuracy, 100% citations.',
    stack: ['Python', 'FastAPI', 'Postgres + pgvector', 'Groq / Gemini', 'Docker', 'LLM-judged evals'],
    repo: 'https://github.com/pravarakyakayithoju/fde-support-assistant',
  },
  {
    id: 'intrusion',
    track: 'ml',
    also: ['sde'],
    kicker: 'ML · Security',
    title: 'Network Intrusion Detection',
    figure: '0.984',
    figureLabel: 'ROC-AUC on the official UNSW-NB15 test set',
    summary: 'Detects malicious flows and classifies attack types. The checks matter more than the score: a ≤1% false-alarm threshold became 4.8% on test because the model partly learned where traffic comes from, and I documented why. Served via FastAPI with validation, batch scoring, Docker and 28 tests.',
    stack: ['scikit-learn', 'Gradient boosting', 'FastAPI', 'Pydantic', 'Docker', 'pytest', 'Locust'],
    repo: 'https://github.com/pravarakyakayithoju/network-intrusion-detection',
  },
  {
    id: 'scene-cnn',
    track: 'ml',
    also: [],
    kicker: 'Deep learning · Ablation',
    title: 'Scene Recognition CNN',
    figure: '85.03%',
    figureLabel: 'test accuracy with label smoothing',
    summary: 'Ported a Keras CNN to PyTorch with the identical architecture, then ran a controlled four-way ablation of mixup and label smoothing (same seed, split and budget). Label smoothing helped (+0.46 pts); mixup didn’t — reported as found.',
    stack: ['PyTorch', 'Keras', 'CNNs', 'Mixup', 'Label smoothing'],
    repo: 'https://github.com/pravarakyakayithoju/scene-recognition-cnn',
  },
  {
    id: 'ranker',
    track: 'ml',
    also: [],
    kicker: 'Ranking · Hackathon',
    title: 'Intelligent Candidate Ranker',
    figure: '100K',
    figureLabel: 'candidates ranked inside a 5-minute, CPU-only budget',
    summary: 'Hybrid ranking for the Redrob hackathon: local sentence embeddings plus ~30 engineered features, the job description’s own disqualifiers as hard gates, and honeypot profiles excluded, producing a top-100 shortlist with grounded reasoning.',
    stack: ['Python', 'Sentence embeddings', 'Feature engineering', 'pandas'],
    repo: 'https://github.com/pravarakyakayithoju/redrob-candidate-ranker',
  },
  {
    id: 'ml-scratch',
    track: 'ml',
    also: [],
    kicker: 'Fundamentals',
    title: 'ML from Scratch',
    figure: '3',
    figureLabel: 'algorithms in pure NumPy, each checked against scikit-learn',
    summary: 'Linear regression, logistic regression and K-Means built from the math — cost functions, gradients and update rules — to understand what happens inside .fit().',
    stack: ['NumPy', 'Gradient descent', 'K-Means', 'matplotlib'],
    repo: 'https://github.com/pravarakyakayithoju/ml-from-scratch',
  },
  {
    id: 'ipl-dashboard',
    track: 'data',
    also: [],
    kicker: 'SQL · Power BI',
    title: 'IPL Analytics Dashboard',
    figure: '200K+',
    figureLabel: 'ball-by-ball records, 2008–2024',
    summary: 'Cleaned in Python, stored in MySQL, analysed with 12+ SQL queries and presented in a two-page Power BI dashboard. Among the findings: average runs per match rose from about 280 to 360 across 16 seasons.',
    stack: ['Python', 'MySQL', 'SQL', 'Power BI', 'DAX'],
    repo: 'https://github.com/pravarakyakayithoju/IPL_analysis',
    image: '/work/ipl-dashboard-1.webp',
    imageAlt: 'Power BI dashboard of IPL statistics',
  },
  {
    id: 'segmentation',
    track: 'data',
    also: ['ml'],
    kicker: 'Clustering · NLP',
    title: 'Customer Segmentation & Sentiment',
    figure: '4',
    figureLabel: 'customer segments from 541,909 transactions',
    summary: 'RFM features, log-transformed and clustered with K-Means (elbow + silhouette), turned 4,338 customers into Champions, New, At-Risk and Churned, each with an action. A TF-IDF + logistic regression model reads review sentiment at 89.7% accuracy.',
    stack: ['pandas', 'K-Means', 'RFM', 'TF-IDF', 'scikit-learn'],
    repo: 'https://github.com/pravarakyakayithoju/customer-segmentation-and-sentiment-analysis',
  },
  {
    id: 'feature-eng',
    track: 'data',
    also: ['ml'],
    kicker: 'Feature engineering',
    title: 'Hotel Cancellation Prediction',
    figure: '119,390',
    figureLabel: 'bookings, 33 raw columns',
    summary: 'A BITS capstone showing that better features — not a bigger model — improve results: from a 6-feature baseline through scaling comparisons, date and categorical features, and a full scikit-learn pipeline with 5-fold cross-validation.',
    stack: ['scikit-learn', 'Pipelines', 'ColumnTransformer', 'Cross-validation'],
    repo: 'https://github.com/pravarakyakayithoju/FeatureEngineering_capstone',
  },
]

export const experience = [
  {
    role: 'Data Analyst Intern',
    track: 'data',
    org: 'Bluestock',
    where: 'Remote',
    when: 'Apr — May 2026',
    points: [
      'Analysed 50,000+ records with Python and SQL and presented the findings to stakeholders through Power BI dashboards used for business decisions.',
    ],
  },
  {
    role: 'Software Development Engineer Intern',
    track: 'sde',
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
    tracks: ['sde'],
    note: 'Interfaces people use on real devices',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'PWAs'],
    seen: 'SkillForge · Bluestock PWA',
  },
  {
    group: 'Systems & languages',
    tracks: ['sde'],
    note: 'How it works beneath the framework',
    items: ['Java', 'C', 'Python', 'SQL', 'Multithreading', 'Object-oriented design', 'Data structures & algorithms'],
    seen: 'Job Scheduler',
  },
  {
    group: 'Back end & services',
    tracks: ['sde', 'ml'],
    note: 'The services behind the screen',
    items: ['REST APIs', 'FastAPI', 'Node.js', 'Flask', 'WebSockets', 'PostgreSQL', 'pgvector', 'MySQL', 'Firebase', 'IndexedDB', 'Docker'],
    seen: 'Drowsiness Detection · FDE Assistant · Bluestock PWA',
  },
  {
    group: 'AI & machine learning',
    tracks: ['ml'],
    note: 'Models that leave the notebook',
    items: ['GPT-4o / LLM APIs', 'RAG & hybrid search', 'PyTorch', 'Scikit-learn', 'OpenCV', 'TF-IDF / NLP', 'K-Means', 'Feature engineering', 'Cross-validation'],
    seen: 'SkillForge · IPL Engine · Intrusion Detection',
  },
  {
    group: 'Data & analytics',
    tracks: ['data'],
    note: 'From raw tables to a decision',
    items: ['SQL', 'MySQL', 'Power BI', 'DAX', 'pandas', 'NumPy', 'matplotlib', 'Exploratory analysis', 'MS Excel'],
    seen: 'E-Commerce Analytics · IPL Dashboard · Bluestock',
  },
  {
    group: 'Practice & tools',
    tracks: ['sde', 'ml', 'data'],
    note: 'How the work gets shipped',
    items: ['Responsive & mobile-first design', 'Accessibility', 'Unit testing', 'Full SDLC', 'Agile', 'Git', 'Vercel'],
    seen: 'Everywhere',
  },
]

export const recognition = [
  { tag: 'Publication', title: 'Lead author, peer-reviewed paper', detail: 'Driver drowsiness detection system — JIIS, Vol. 11, Issue 3, 2026', url: 'https://matjournals.net/engineering/index.php/JIIS/article/view/4048' },
  { tag: 'Selection', title: 'McKinsey Forward', detail: 'Selected for the competitive global programme in structured problem solving, teamwork and client communication' },
  { tag: 'Practice', title: '500+ DSA problems', detail: 'Solved on LeetCode', url: 'https://leetcode.com/u/pravarakya/' },
  { tag: 'Certification', title: 'Python & AI / ML', detail: 'freeCodeCamp Python · HackerRank Python (verified) · IBM AI and ML' },
]
