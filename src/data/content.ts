/**
 * ALL site content lives here. Everything marked PLACEHOLDER should be
 * replaced with your real information; no component needs to change.
 */

export const profile = {
  name: 'Vaceff Vlad', // PLACEHOLDER: confirm spelling
  role: 'Software engineer, Computer Science graduate',
  summary:
    'I like small systems that are easy to reason about, and I pick the tool after I understand the problem. Open to graduate software, backend and DevOps roles.',
  heroChips: ['TypeScript', 'Python', 'SQL', 'REST APIs', 'Docker', 'CI pipelines'],
  bio: [
    // PLACEHOLDER: write in your own voice.
    'I recently finished a Computer Science degree focused on software engineering. I enjoy the part of the job where a vague need turns into something you can draw, build and test.',
    'At university I gravitated to backend and delivery work: APIs, data models, pipelines. I also care about the last ten percent: the error message that actually helps and the page that works with a keyboard.',
    'Outside code I write short notes about small things I find interesting.',
  ],
  facts: [
    { label: 'Degree', value: 'BSc Computer Science, [University]' },
    { label: 'Location', value: '[City], open to remote or hybrid' },
    { label: 'Open to', value: 'Graduate software, backend and DevOps roles' },
    { label: 'Languages', value: '[Native language], English (C1)' },
  ],
  links: {
    github: 'https://github.com/', // PLACEHOLDER
    linkedin: 'https://www.linkedin.com/in/vaceff-vlad-gabriel',
    email: 'you@example.com', // PLACEHOLDER
    cv: '', // e.g. '/cv.pdf' after putting the file in /public; button hides when empty
  },
};

export type Project = {
  title: string;
  /** Short, shown clamped to 3 lines on the card. */
  blurb: string;
  /** The one design decision worth mentioning, and what it cost. */
  tradeoff: string;
  stack: string[];
  /** e.g. "Solo · Full stack" */
  role: string;
  /** Link to code or live demo ("View the code"). */
  link?: string;
  /** URL shown in the browser bar of the screenshot frame. */
  url: string;
  /** 16:10 screenshot in /public/projects/, e.g. '/projects/queueless.png'. */
  image?: string;
};

// PLACEHOLDER: replace with real projects. The deck shows the top three and counts the rest.
export const projects: Project[] = [
  {
    title: 'QueueLess',
    blurb: 'Virtual queue for a campus helpdesk. Students see their place live, staff see demand by hour.',
    tradeoff: 'WebSockets over polling, for live updates at the cost of harder hosting.',
    stack: ['TypeScript', 'Postgres', 'WebSockets'],
    role: 'Solo · Full stack',
    url: 'queueless.example',
    link: 'https://github.com/',
  },
  {
    title: 'Project Two',
    blurb: 'A university or team project. Say what it does and what you personally built.',
    tradeoff: 'One sentence on a decision you made and what it cost.',
    stack: ['Python', 'FastAPI', 'Redis'],
    role: 'Team of 4 · Backend',
    url: 'project-two.example',
    link: 'https://github.com/',
  },
  {
    title: 'Project Three',
    blurb: 'Something with a visible UI makes the best screenshot.',
    tradeoff: 'One sentence on a decision you made and what it cost.',
    stack: ['Astro', 'CSS', 'GitHub Actions'],
    role: 'Solo · Frontend',
    url: 'project-three.example',
    link: 'https://github.com/',
  },
  {
    title: 'Project Four',
    blurb: 'Systems, embedded, data: whatever shows range.',
    tradeoff: 'One sentence on a decision you made and what it cost.',
    stack: ['C', 'Linux', 'Make'],
    role: 'Coursework',
    url: 'project-four.example',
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

// PLACEHOLDER: adjust honestly; the "planned" nodes are the interesting part.
export const skillTree: Branch[] = [
  {
    name: 'Foundations',
    blurb: 'Where every branch grows from.',
    items: [
      { name: 'Data structures & algorithms', status: 'known' },
      { name: 'Operating systems', status: 'known' },
      { name: 'Networking', status: 'known' },
      { name: 'Databases (SQL)', status: 'known' },
      { name: 'Distributed systems', status: 'learning' },
    ],
  },
  {
    name: 'Building software',
    blurb: 'Languages are tools; these are the ones in my belt.',
    items: [
      { name: 'Python', status: 'known' },
      { name: 'Java', status: 'known' },
      { name: 'C / C++', status: 'known' },
      { name: 'TypeScript', status: 'learning' },
      { name: 'Go', status: 'planned' },
      { name: 'Rust', status: 'planned' },
    ],
  },
  {
    name: 'Shipping & operating',
    blurb: 'Getting code safely to production and keeping it alive.',
    items: [
      { name: 'Git & code review', status: 'known' },
      { name: 'Linux & shell', status: 'known' },
      { name: 'Docker', status: 'known' },
      { name: 'GitHub Actions (CI/CD)', status: 'learning' },
      { name: 'Kubernetes', status: 'planned' },
      { name: 'Terraform', status: 'planned' },
      { name: 'Observability', status: 'planned' },
    ],
  },
  {
    name: 'Beyond code',
    blurb: 'The part that makes systems useful.',
    items: [
      { name: 'System design', status: 'learning' },
      { name: 'Testing strategy', status: 'learning' },
      { name: 'Security basics', status: 'planned' },
      { name: 'Technical writing', status: 'learning' },
    ],
  },
];

export const philosophy = {
  title: 'Tools, not tribes',
  quote: "I don't have a favourite language. I have a favourite question: what does this project need?",
  body: "Languages and frameworks each make some things cheap and others expensive. I try to choose based on the team, the constraints and how long the thing has to live, and I'm happy to learn the one you already use.",
  cases: [
    // PLACEHOLDER: opinions are yours to edit. Rendered as "I'd reach for {pick} because {why}".
    { situation: 'a quick internal tool', pick: 'Python', why: 'it gets a useful version out in a day.' },
    { situation: 'a shared web app', pick: 'TypeScript', why: 'types keep a growing team honest.' },
    { situation: 'a busy network service', pick: 'Go', why: 'concurrency and deployment stay simple.' },
    { situation: 'mostly content', pick: 'Astro', why: 'it ships very little JavaScript.' },
  ],
};

/** Shown under the heading. Delete once the grades below are your real ones. */
export const gradesNote = 'Sample data.';

export type Subject = { name: string; score: number }; // score out of 10
export type Year = { label: string; subjects: Subject[] };

// PLACEHOLDER: use your real subjects and grades. Score is /10; stars = score / 2.
export const grades: Year[] = [
  {
    label: 'Year 1',
    subjects: [
      { name: 'Calculus', score: 8 },
      { name: 'Linear Algebra', score: 8.5 },
      { name: 'Programming Fundamentals', score: 10 },
      { name: 'Computer Architecture', score: 9 },
    ],
  },
  {
    label: 'Year 2',
    subjects: [
      { name: 'Data Structures & Algorithms', score: 9.5 },
      { name: 'Databases', score: 9 },
      { name: 'Operating Systems', score: 8.5 },
      { name: 'Object-Oriented Programming', score: 10 },
    ],
  },
  {
    label: 'Year 3',
    subjects: [
      { name: 'Computer Networks', score: 9 },
      { name: 'Software Engineering', score: 9.5 },
      { name: 'Distributed Systems', score: 8 },
      { name: 'Bachelor Thesis', score: 10 },
    ],
  },
];

export const average = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
export const overallAverage = average(grades.flatMap((y) => y.subjects.map((s) => s.score)));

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
