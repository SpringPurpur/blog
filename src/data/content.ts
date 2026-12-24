/**
 * ALL site content lives here. Everything marked PLACEHOLDER should be
 * replaced with your real information; no component needs to change.
 */

export const profile = {
  name: 'Vaceff Vlad',
  role: 'Software engineer, Economic Informatics graduate',
  summary:
    'I build and verify software for systems where correctness, security and compliance matter, from C packet capture to event-driven enterprise services. Open to backend, data, low-level and SAP consulting roles.',
  heroChips: ['C', 'Python', 'SQL', 'Java', 'TypeScript', 'Docker'],
  bio: [
    "I graduated in Economic Informatics at the Bucharest University of Economic Studies (ASE), a degree at the intersection of software engineering and economics, with an overall grade of 9.09 and a 10/10 thesis. I'm now enrolled in the IT&C Security master's programme at ASE.",
    'My thesis, Corvus IDS, is a network intrusion detection system I built solo: a C packet-capture engine, a Python machine-learning layer and a real-time dashboard. I like following a problem from the machine level up to something a person can read, and I care how systems behave in big, regulated organisations.',
    "Alongside, I'm building FriendCamp, a privacy-first location-sharing app, and co-founding QuantCode, a CS tutoring platform. In May 2026 my team placed 2nd at the Google Student AI Hackathon.",
  ],
  facts: [
    { label: 'Degree', value: 'BSc Economic Informatics, ASE Bucharest (2023 to 2026)' },
    { label: 'Master’s', value: 'IT&C Security, ASE Bucharest (enrolled)' },
    { label: 'Thesis', value: 'Corvus IDS, graded 10/10' },
    { label: 'Location', value: 'Bucharest' },
    { label: 'Open to', value: 'Backend, data analysis, low-level C/C++, SAP consulting' },
    { label: 'Languages', value: '[Native language], English (level)' }, // TODO
  ],
  links: {
    github: 'https://github.com/SpringPurpur',
    linkedin: 'https://www.linkedin.com/in/vaceff-vlad-gabriel',
    email: 'vaceffv@gmail.com',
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
    title: 'S(o)ap Enterprise Suite',
    blurb:
      "An event-driven order-to-cash and procurement platform modelled on SAP's SD, MM and FI modules. Three services in three languages, integrated only through RabbitMQ.",
    tradeoff:
      'Each service owns its database and talks only through events, so a message can arrive twice. Handlers are idempotent, so a redelivery cannot create a second invoice.',
    stack: ['Node.js', '.NET', 'Spring Boot', 'RabbitMQ', 'Angular'],
    role: 'Personal project',
    url: 'soap · dashboard',
    link: 'https://github.com/SpringPurpur/s-o-ap-light-enterprise-suite',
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

export type SkillStatus = 'known' | 'learning' | 'planned' | 'paused';
export type SkillLevel = 'foundational' | 'working' | 'strong';

export const skillStatusLabel: Record<SkillStatus, string> = {
  known: 'I know it',
  learning: 'Learning now',
  planned: 'Planned next',
  paused: 'Paused',
};

export type Skill = { name: string; status: SkillStatus; level?: SkillLevel; note?: string };
export type Branch = { name: string; blurb: string; items: Skill[] };

// Levels are an honest estimate: foundational = I understand the basics and have built small things,
// working = I have shipped something real with it, strong = I would lead on it.
export const skillTree: Branch[] = [
  {
    name: 'Systems & low level',
    blurb: 'Understanding code down to what the machine runs.',
    items: [
      { name: 'C', status: 'known', level: 'working', note: 'Packet-capture engine in Corvus IDS.' },
      { name: 'Packet capture (libpcap)', status: 'known', level: 'working' },
      { name: 'Operating systems', status: 'known' },
      {
        name: 'CUDA',
        status: 'learning',
        level: 'foundational',
        note: 'Self-study with the PMPP book. Vector addition done; now on 2D grids and image processing.',
      },
      {
        name: 'Reading PTX and SASS',
        status: 'learning',
        level: 'foundational',
        note: 'Disassembling compiled binaries to see what the compiler produces.',
      },
      {
        name: 'Embedded & electronics',
        status: 'learning',
        level: 'foundational',
        note: 'On simulators: Tinkercad (Arduino), Wokwi (ESP32, Raspberry Pi).',
      },
    ],
  },
  {
    name: 'Networking & security',
    blurb: 'How systems talk, and how they are attacked and defended. Security items come from the MSc IT&C Security.',
    items: [
      { name: 'CCNA 1', status: 'known', level: 'foundational', note: 'Certified.' },
      { name: 'Routers & enterprise networks', status: 'planned', note: 'The next step after CCNA 1.' },
      {
        name: 'Cryptography fundamentals',
        status: 'known',
        level: 'foundational',
        note: 'PRNGs, hashes, MACs, symmetric and asymmetric algorithms.',
      },
      {
        name: 'Applied cryptography',
        status: 'known',
        level: 'foundational',
        note: "Hashes, AES and RSA with Java's security API and OpenSSL.",
      },
      { name: 'Digital signatures', status: 'known', level: 'foundational' },
      {
        name: 'Security protocols & standards',
        status: 'known',
        level: 'foundational',
        note: 'IPsec, TLS, PGP, JWT, OAuth, Kerberos. Studied how they work.',
      },
      {
        name: 'Malware & antivirus internals',
        status: 'known',
        level: 'foundational',
        note: 'Viruses and antivirus written in x86 assembly, run in DOSBox.',
      },
      { name: 'IT audit & security law', status: 'learning', note: 'GDPR so far.' },
    ],
  },
  {
    name: 'Backend & enterprise',
    blurb: 'Services, data and integration.',
    items: [
      { name: 'Python & FastAPI', status: 'known', level: 'working' },
      { name: 'TypeScript & Node.js', status: 'known', level: 'working' },
      { name: 'Java & Spring Boot', status: 'known', level: 'working' },
      { name: 'C# & .NET', status: 'known', level: 'working' },
      { name: 'RabbitMQ & event-driven design', status: 'known', level: 'working', note: 'Three services integrated only through events.' },
      { name: 'Databases', status: 'known', level: 'working', note: 'PostgreSQL, MongoDB, SQLite, Oracle.' },
      { name: 'Docker Compose', status: 'known', level: 'working' },
      { name: 'SAP SD, MM and FI concepts', status: 'known', level: 'foundational', note: 'Modelled as services in the S(o)ap project.' },
      { name: 'ABAP on SAP BTP', status: 'known', level: 'foundational', note: 'Basics completed; no official certificate.' },
      { name: 'GitHub Actions (CI/CD)', status: 'learning' },
    ],
  },
  {
    name: 'Maths, data & ML',
    blurb: 'The maths behind the machines.',
    items: [
      { name: 'Algebra & calculus', status: 'known', level: 'working', note: 'University level.' },
      { name: 'Statistics & probability', status: 'known', level: 'working' },
      {
        name: 'Data analysis & econometrics',
        status: 'known',
        level: 'foundational',
        note: 'Coursework: econometrics, time series, statistical surveys, software for data analysis.',
      },
      { name: 'Anomaly detection', status: 'known', level: 'working', note: 'Online Isolation Forest in Corvus IDS.' },
      { name: 'LLM APIs (Gemini, Claude)', status: 'known', level: 'working' },
      { name: 'Local LLMs (Qwen)', status: 'known', level: 'working', note: 'Deployed on my own machine.' },
      { name: 'AI-assisted development', status: 'known', level: 'working', note: 'Spec, plan, independent review.' },
      {
        name: 'Machine learning from scratch',
        status: 'learning',
        level: 'foundational',
        note: 'The goal behind the CUDA study: a library built from scratch.',
      },
      { name: 'Engineering-level maths', status: 'planned', note: 'Needed to justify the GPU optimisations.' },
    ],
  },
  {
    name: 'Mobile',
    blurb: 'Enjoyed it; on the back burner for now.',
    items: [
      { name: 'Kotlin & Android', status: 'paused', level: 'working', note: 'Small local market.' },
      { name: 'Swift & iOS', status: 'paused', level: 'foundational', note: 'Needs a Mac; tried through a virtual machine.' },
      { name: 'Supabase real-time', status: 'known', level: 'working', note: 'Traded real-time for manageable free-tier limits.' },
      { name: 'Maps & location', status: 'known', level: 'working' },
    ],
  },
  {
    name: 'Exploring',
    blurb: 'Things I may dive into one day.',
    items: [
      { name: 'Radio technology', status: 'planned' },
      { name: 'FORTRAN', status: 'planned' },
      { name: 'Game development', status: 'planned' },
    ],
  },
];

export const philosophy = {
  title: 'Tools, not tribes',
  quote: "I don't have a favourite language. I have a favourite question: what does this project need?",
  body: 'Every tool makes some things cheap and others expensive. I choose by the constraint, name the cost, and learn whatever you already use.',
  // Rendered as: If the project is... {situation} / I'd reach for {pick} because {why} / Cost: {cost}
  cases: [
    {
      situation: 'reading network traffic at line rate',
      pick: 'C',
      why: 'per-packet latency leaves no room for an interpreter (libpcap, as in Corvus IDS).',
      cost: 'manual memory management, so it needs heavy testing.',
    },
    {
      situation: 'doing cryptography on the wire',
      pick: 'C with OpenSSL',
      why: 'it is the standard, heavily reviewed toolkit behind most TLS.',
      cost: 'one misused call is a vulnerability, so I use vetted primitives and never write my own.',
    },
    {
      situation: 'running on a microcontroller',
      pick: 'C',
      why: 'memory is counted in kilobytes and I need control of the hardware.',
      cost: 'no safety net. I am learning on simulators first.',
    },
    {
      situation: 'analysis or an ML prototype',
      pick: 'Python',
      why: 'it gets a useful result out in a day.',
      cost: 'speed, which I move to C or CUDA only when measured.',
    },
    {
      situation: 'an integrated business system',
      pick: 'Java or .NET',
      why: 'mature ecosystems and long-term support suit systems that must live for years.',
      cost: 'more ceremony than a script.',
    },
    {
      situation: 'mostly content',
      pick: 'Astro',
      why: 'it ships very little JavaScript.',
      cost: 'not the tool for heavy interactivity.',
    },
  ],
};

export const agentWorkflow = {
  title: 'How I work with AI agents',
  lead: 'Agents write a lot of code now, so the skill that matters is deciding what to build and proving it is right. This is my process.',
  steps: [
    {
      title: 'Frame the need',
      text: 'I write down what the solution must do, the candidate technologies and the use cases.',
    },
    {
      title: 'Plan and document',
      text: 'An agent drafts the architecture and the documentation from that brief.',
    },
    {
      title: 'Independent review',
      text: 'A separate agent tests and reviews the result, so the code is never graded by the one that wrote it.',
    },
    {
      title: 'Context by folder',
      text: 'I give agents context through a folder structure instead of open-ended loops. It saves usage and keeps them focused.',
    },
  ],
  note: 'I also run models on my own machine, such as Qwen. My low-level background helps me check what generated code actually does.',
};

/** Shown under the heading. */
export const gradesNote = '';

export type Subject = { name: string; score: number }; // score out of 10
export type Year = { label: string; subjects: Subject[] };

/** Overall grade for the whole degree, as stated on your profile. */
export const OVERALL_GRADE = 9.09;

// Source: official transcript. Physical Education is pass/fail ("Admis"), so it is left out.
export const grades: Year[] = [
  {
    label: 'Year 1 · 2023/24',
    subjects: [
      { name: 'Economics', score: 9 },
      { name: 'Algebra', score: 9 },
      { name: 'Fundamentals of Statistics', score: 10 },
      { name: 'Fundamentals of Operations Research', score: 10 },
      { name: 'Fundamentals of Information Technology', score: 10 },
      { name: 'Fundamentals of Computer Programming', score: 5 },
      { name: 'English and Specialised Communication', score: 10 },
      { name: 'Mathematical Analysis', score: 10 },
      { name: 'Statistics', score: 10 },
      { name: 'Algorithms and Programming Techniques', score: 8 },
      { name: 'Operating Systems', score: 9 },
      { name: 'Fundamentals of Economic Cybernetics', score: 10 },
      { name: 'Marketing', score: 7 },
      { name: 'Accounting', score: 10 },
    ],
  },
  {
    label: 'Year 2 · 2024/25',
    subjects: [
      { name: 'Object-Oriented Programming', score: 10 },
      { name: 'Databases', score: 10 },
      { name: 'Macroeconomic Statistics', score: 8 },
      { name: 'Probability and Mathematical Statistics', score: 6 },
      { name: 'Quantitative Microeconomics', score: 10 },
      { name: 'Management', score: 8 },
      { name: 'Finance', score: 10 },
      { name: 'Windows Application Programming', score: 8 },
      { name: 'Quantitative Macroeconomics', score: 10 },
      { name: 'Evolutionary Programming and Genetic Algorithms', score: 10 },
      { name: 'Data Structures', score: 8 },
      { name: 'Multiparadigm Programming (Java)', score: 10 },
      { name: 'Oracle DBMS', score: 10 },
      { name: 'Specialty Internship', score: 10 },
      { name: 'Risk Management in International Business', score: 10 },
    ],
  },
  {
    label: 'Year 3 · 2025/26',
    subjects: [
      { name: 'Econometrics', score: 10 },
      { name: 'Information Systems Design', score: 9 },
      { name: 'Mobile Devices and Applications', score: 8 },
      { name: 'Multimedia', score: 8 },
      { name: 'Software Development for Data Analysis', score: 8 },
      { name: 'Web Technologies', score: 9 },
      { name: 'Surveys and Statistical Polls', score: 10 },
      { name: 'Sociology', score: 10 },
      { name: 'Time Series', score: 9 },
      { name: 'Computer Networks', score: 9 },
      { name: 'Software Packages', score: 10 },
      { name: 'Economic Information Systems', score: 9 },
      { name: 'Software Quality and Testing', score: 9 },
      { name: 'Business Law', score: 8 },
    ],
  },
  {
    label: 'Final exams · 2026',
    subjects: [
      { name: 'Fundamental and Specialty Knowledge Exam', score: 10 },
      { name: 'Bachelor Thesis Defence (Corvus IDS)', score: 10 },
    ],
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
