/**
 * ALL site content lives here. Everything marked PLACEHOLDER should be
 * replaced with your real information; no component needs to change.
 */

export const profile = {
  name: 'Vaceff Vlad',
  role: 'Software engineer, Economic Informatics graduate',
  summary:
    'I build systems end to end, from a C packet-capture engine to a native Android app, and I pick the tool after I understand the problem.', // TODO: add the roles you want ("Open to ...")
  heroChips: ['Kotlin', 'Python', 'C', 'TypeScript', 'SQL', 'Docker'],
  bio: [
    "I graduated in Economic Informatics at the Bucharest University of Economic Studies (ASE), a degree at the intersection of software engineering and economics, with an overall grade of 9.09 and a 10/10 thesis.",
    'My thesis, Corvus IDS, is a network intrusion detection system I built solo: a C packet-capture engine, a Python machine-learning layer and a real-time dashboard. I like following a problem all the way from raw data to something a person can read.',
    "Alongside, I'm building FriendCamp, a privacy-first location-sharing app, and co-founding QuantCode, a CS tutoring platform. In May 2026 my team placed 2nd at the Google Student AI Hackathon.",
  ],
  facts: [
    { label: 'Degree', value: 'BSc Economic Informatics, ASE Bucharest (2023 to 2026)' },
    { label: 'Thesis', value: 'Corvus IDS, graded 10/10' },
    { label: 'Location', value: '[City], open to remote or hybrid' }, // TODO
    { label: 'Languages', value: '[Native language], English (level)' }, // TODO
  ],
  links: {
    github: 'https://github.com/', // TODO: your GitHub profile
    linkedin: 'https://www.linkedin.com/in/vaceff-vlad-gabriel',
    email: 'you@example.com', // TODO
    cv: '', // e.g. '/cv.pdf' after putting the file in /public; button hides when empty
  },
};

export type Project = {
  title: string;
  /** Short, shown clamped to 3 lines on the card. */
  blurb: string;
  /** One design decision or defining approach (shown as "Approach:"). */
  tradeoff: string;
  stack: string[];
  /** e.g. "Solo · Full stack" */
  role: string;
  /** Link to code or live demo ("View the code"). Hidden when empty. */
  link?: string;
  /** Text in the screenshot frame's browser bar (a URL once you have a live one). */
  url: string;
  /** 16:10 screenshot in /public/projects/, e.g. '/projects/corvus.png'. */
  image?: string;
};

// The deck shows the top three cards and counts the rest.
export const projects: Project[] = [
  {
    title: 'Corvus IDS',
    blurb:
      'Network intrusion detection built solo as my thesis (10/10). A C packet-capture engine feeds an Online Isolation Forest that scores network flows in real time.',
    tradeoff:
      'Scores flows against a configurable sensitivity threshold instead of hard-coded signatures. Under 2% false positives and sub-second detection across 11 test scenarios.',
    stack: ['C', 'Python', 'FastAPI', 'React', 'Docker'],
    role: 'Solo · Thesis project',
    url: 'corvus-ids · dashboard',
    // link: 'https://github.com/<you>/<repo>', // TODO
  },
  {
    title: 'FriendCamp',
    blurb:
      'A privacy-first location-sharing app for friends, an alternative to Life360. Native Android in Kotlin, with iOS in development, on a Supabase backend.',
    tradeoff: 'Every architectural decision starts from one question: who controls the data, and when does it disappear.',
    stack: ['Kotlin', 'Android', 'Supabase'],
    role: 'Solo · In pilot with friends',
    url: 'friendcamp · android',
  },
  {
    title: 'QuantCode',
    blurb:
      'An online platform connecting high school students with CS tutors, with progress tracking for parents and students, homework, tests and exam simulations.',
    tradeoff: 'Structured progress tracking and exam preparation first; a multi-language bootcamp later. Landing page is live.',
    stack: ['EdTech', 'Co-founded', 'In development'],
    role: 'Co-founder',
    url: 'quantcode · landing page',
  },
  {
    title: 'Google Student AI Hackathon',
    blurb:
      'A social community Android app MVP built with a team of 3 to 4, placing 2nd. Gemini API powers the AI community features.',
    tradeoff: 'Concept to working demo within the hackathon timeframe, built natively in Kotlin in the Antigravity IDE.',
    stack: ['Kotlin', 'Gemini API', 'Android'],
    role: 'Team of 3 to 4 · 2nd place',
    url: 'hackathon · android mvp',
  },
];

export type SkillStatus = 'known' | 'learning' | 'planned';

export const skillStatusLabel: Record<SkillStatus, string> = {
  known: 'I know it',
  learning: 'Learning now',
  planned: 'Planned next',
};

export type Branch = {
  name: string;
  blurb: string;
  items: { name: string; status: SkillStatus }[];
};

// Built from your projects and degree. The "planned" nodes are placeholders: edit them.
export const skillTree: Branch[] = [
  {
    name: 'Foundations',
    blurb: 'From the Economic Informatics curriculum.',
    items: [
      { name: 'Software development', status: 'known' },
      { name: 'Databases', status: 'known' },
      { name: 'Operating systems', status: 'known' },
      { name: 'Statistics', status: 'known' },
      { name: 'Computer networks', status: 'known' },
    ],
  },
  {
    name: 'Languages & frameworks',
    blurb: 'Languages are tools; these are the ones I have shipped with.',
    items: [
      { name: 'C', status: 'known' },
      { name: 'Python & FastAPI', status: 'known' },
      { name: 'Kotlin (Android)', status: 'known' },
      { name: 'TypeScript & React', status: 'known' },
      { name: 'Swift (iOS)', status: 'learning' },
    ],
  },
  {
    name: 'Data & machine learning',
    blurb: 'Making sense of streams of data.',
    items: [
      { name: 'Anomaly detection', status: 'known' },
      { name: 'Real-time pipelines (WebSocket)', status: 'known' },
      { name: 'LLM APIs (Gemini, Claude)', status: 'known' },
    ],
  },
  {
    name: 'Shipping & operating',
    blurb: 'Getting code running reliably.',
    items: [
      { name: 'Docker Compose & health checks', status: 'known' },
      { name: 'Supabase backend', status: 'known' },
      { name: 'Automated testing', status: 'known' },
      { name: 'GitHub Actions (CI/CD)', status: 'learning' },
      { name: 'Kubernetes', status: 'planned' },
      { name: 'Observability', status: 'planned' },
    ],
  },
  {
    name: 'Product & business',
    blurb: 'The economics half of the degree.',
    items: [
      { name: 'Micro & macroeconomics', status: 'known' },
      { name: 'Building a product with a co-founder', status: 'learning' },
      { name: 'Technical writing', status: 'learning' },
    ],
  },
];

export const philosophy = {
  title: 'Tools, not tribes',
  quote: "I don't have a favourite language. I have a favourite question: what does this project need?",
  body: "Languages and frameworks each make some things cheap and others expensive. I try to choose based on the team, the constraints and how long the thing has to live, and I'm happy to learn the one you already use.",
  cases: [
    // Based on what you have built. Edit freely; rendered as "I'd reach for {pick} because {why}".
    { situation: 'a quick tool or ML prototype', pick: 'Python', why: 'it gets a useful version out in a day.' },
    { situation: 'a native mobile app', pick: 'Kotlin', why: 'the platform tooling does the heavy lifting.' },
    { situation: 'packet capture or tight loops', pick: 'C', why: 'I need control over memory and latency.' },
    { situation: 'mostly content', pick: 'Astro', why: 'it ships very little JavaScript.' },
  ],
};

/** Shown under the heading. */
export const gradesNote = 'Per-subject grades coming soon.';

export type Subject = { name: string; score: number }; // score out of 10
export type Year = { label: string; subjects: Subject[] };

/** Official overall grade for the whole degree. */
export const OVERALL_GRADE = 9.09;

// TODO: add your real subjects as { name, score } per year. Score is /10; stars = score / 2.
export const grades: Year[] = [
  {
    label: 'Thesis',
    subjects: [{ name: 'Bachelor thesis: Corvus IDS', score: 10 }],
  },
];

export const average = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
export const overallAverage = OVERALL_GRADE;

export type Scenario = {
  id: string;
  label: string;
  situation: string;
  /** Columns left to right. */
  architecture: { label: string; nodes: { name: string; note: string }[] }[];
  pipeline: { step: string; detail: string }[];
  offer: string[];
  file: string;
};

// PLACEHOLDER-ish: generic, defensible examples; tune to your real strengths.
export const scenarios: Scenario[] = [
  {
    id: 'mvp',
    label: 'Startup MVP',
    file: 'mvp.arch',
    situation: 'You need a first version in front of users in six weeks, without painting yourself into a corner.',
    architecture: [
      { label: 'Client', nodes: [{ name: 'Web app', note: 'Astro + TS' }] },
      { label: 'API', nodes: [{ name: 'One service', note: 'modular monolith' }] },
      {
        label: 'Data',
        nodes: [
          { name: 'Postgres', note: 'managed' },
          { name: 'File storage', note: 'uploads' },
        ],
      },
      {
        label: 'External',
        nodes: [
          { name: 'Auth provider', note: "don't build it" },
          { name: 'Email', note: 'transactional' },
        ],
      },
    ],
    pipeline: [
      { step: 'Commit', detail: 'small, reviewed' },
      { step: 'Test', detail: 'unit and integration' },
      { step: 'Build', detail: 'one image' },
      { step: 'Deploy', detail: 'staged rollout' },
      { step: 'Observe', detail: 'logs and metrics' },
    ],
    offer: [
      'A small design that one person can hold in their head',
      'Automated deploys from the first week',
      'A written list of shortcuts, so they can be repaid',
    ],
  },
  {
    id: 'spikes',
    label: 'Traffic spikes',
    file: 'spikes.arch',
    situation: 'A shop that is fine all year and falls over on the one day that matters.',
    architecture: [
      { label: 'Edge', nodes: [{ name: 'CDN', note: 'cache static + pages' }, { name: 'Load balancer', note: 'health checks' }] },
      { label: 'API', nodes: [{ name: 'Stateless API', note: 'autoscaled' }] },
      { label: 'Async', nodes: [{ name: 'Queue', note: 'absorbs bursts' }, { name: 'Workers', note: 'emails, stock' }] },
      { label: 'Data', nodes: [{ name: 'Redis', note: 'hot reads' }, { name: 'Postgres', note: 'primary + replicas' }] },
    ],
    pipeline: [
      { step: 'Commit', detail: 'small, reviewed' },
      { step: 'Test', detail: 'plus a load test' },
      { step: 'Build', detail: 'immutable image' },
      { step: 'Canary', detail: '5% then all' },
      { step: 'Observe', detail: 'alerts on SLOs' },
    ],
    offer: [
      'Measure first: find the real bottleneck before adding boxes',
      'Queue and cache the slow, bursty parts',
      'Load tests in the pipeline, so regressions show up early',
    ],
  },
  {
    id: 'legacy',
    label: 'Legacy migration',
    file: 'legacy.arch',
    situation: 'A ten-year-old monolith everyone is afraid to touch, and a business that cannot pause for a rewrite.',
    architecture: [
      { label: 'Client', nodes: [{ name: 'Existing apps', note: 'unchanged' }] },
      { label: 'Routing', nodes: [{ name: 'Proxy', note: 'routes per feature' }] },
      { label: 'Services', nodes: [{ name: 'New service', note: 'one slice at a time' }, { name: 'Monolith', note: 'shrinks over time' }] },
      { label: 'Data', nodes: [{ name: 'New store', note: 'owned by service' }, { name: 'Legacy DB', note: 'read via events' }] },
    ],
    pipeline: [
      { step: 'Pin', detail: 'tests on current behaviour' },
      { step: 'Route', detail: 'one slice to new code' },
      { step: 'Compare', detail: 'shadow traffic' },
      { step: 'Cut over', detail: 'behind a flag' },
      { step: 'Retire', detail: 'delete the old code' },
    ],
    offer: [
      'Small, reversible steps instead of a big-bang rewrite',
      'Tests first, so "it still works" can be shown',
      'Progress the business can see every week',
    ],
  },
];
