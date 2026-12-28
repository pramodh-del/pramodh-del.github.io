import type { IconName } from '../components/Icons'

// Everything the site says lives here, so content changes never touch components.

export type DiagramKey = 'soap' | 'aws' | 'forms' | 'perf'

export interface CaseStudy {
  id: string
  tab: string
  tabLong: string
  color: string
  tabText: string
  when: string
  title: string
  summary: string
  metric: { value: string; label: string }
  details: { term: string; desc: string }[]
  tags: string[]
  badge: string
  diagram: DiagramKey
}

export const profile = {
  name: 'PRAMODH',
  fullName: 'Kadam Pramodh',
  role: 'Backend Engineer',
  city: 'Hyderabad',
  timeZone: 'Asia/Kolkata',
  email: 'pramodhkadam222@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kadam-pramodh-88975432a',
  github: 'https://github.com/pramodh-del',
  credly: 'https://www.credly.com/badges/94e19993-715b-43a9-8365-962c75146179',
  availability: 'Open to backend roles',
  tagline: ['I build backend systems', 'that stay up at 2 AM.'],
  about:
    '2 years 7 months at Accenture on a Fortune 500 insurance platform serving 275,000 API requests a day. I design the API, tune the SQL, provision the infrastructure and pick up the production defect when it breaks.',
  lookingFor: 'Open to backend engineering roles at product companies and GCCs. Hyderabad, or remote.',
}

export const chips: { label: string; icon: IconName; bg: string; fg: string }[] = [
  { label: 'Java & Spring Boot', icon: 'braces', bg: 'var(--spring)', fg: 'var(--ink)' },
  { label: 'AWS & Terraform', icon: 'cloud', bg: 'var(--aws)', fg: 'var(--ink)' },
  { label: 'SQL Performance', icon: 'bolt', bg: 'var(--oracle)', fg: '#fff' },
  { label: 'Event-Driven Systems', icon: 'arrow', bg: 'var(--blue)', fg: '#fff' },
]

export const facts = [
  { value: '275K', label: 'API requests a day on the platform' },
  { value: '67%', label: 'Faster startup after Java 8 → 21 migration' },
  { value: '3m→15s', label: 'Production timeout fixed' },
  { value: '99%', label: 'Less log noise, 25.4M → 8,230 lines a day' },
]

export const tickets = [
  { year: '2024', caption: 'May · joined Accenture', bg: '#EAF5E2', rotate: -6 },
  { year: '2026', caption: 'June · promoted to Analyst', bg: '#FFF2DC', rotate: 12 },
]

export const cases: CaseStudy[] = [
  {
    id: 'soap',
    tab: 'Case 01',
    tabLong: 'migration',
    color: 'var(--spring)',
    tabText: 'var(--ink)',
    when: '2026 · Analyst',
    title: 'Moving a 26-operation SOAP platform to Spring Boot without breaking a single client',
    summary:
      'A legacy Group Benefits SOAP service built with WebLogic Ant tooling on Java 8, moved onto an embedded Spring Boot 4 and Apache CXF JAR on Java 21. Startup went from 15 s to under 5 s.',
    metric: { value: '0', label: 'contract changes for 3 existing clients' },
    details: [
      {
        term: 'Problem',
        desc: 'Existing clients had generated stubs from the published WSDL. Any change to names, types or element order would break them.',
      },
      {
        term: 'What I did',
        desc: 'Migrated the build from Ant to Maven, moved javax to jakarta, and rebuilt the service on CXF across three Oracle UCP datasources.',
      },
      { term: 'How I proved it', desc: 'Compared the SHA-256 of the old and new WSDL. Byte-for-byte identical.' },
    ],
    tags: ['Java 21', 'Spring Boot', 'Apache CXF'],
    badge: '26 operations',
    diagram: 'soap',
  },
  {
    id: 'aws',
    tab: 'Case 02',
    tabLong: 'AWS',
    color: 'var(--aws)',
    tabText: 'var(--ink)',
    when: '2026 · Analyst',
    title: 'Moving an event publishing service off IBM MQ onto AWS',
    summary:
      'Rebuilt a Group Benefits event and acknowledgement API on Spring Boot and Java 21, and provisioned its runtime in Terraform.',
    metric: { value: '25 min', label: 'retry window before a message reaches the DLQ' },
    details: [
      {
        term: 'Problem',
        desc: 'Outbound dispatch ran on IBM MQ with a scheduled batch bootstrap. Failed messages had no clean retry or parking path.',
      },
      {
        term: 'What I did',
        desc: 'Owned the publisher stack in Terraform: an EventBridge schedule, Lambda, SQS FIFO queues with per-entity ordering, and a 5-attempt redrive to a 14-day dead letter queue. Large payloads go to S3 using the claim-check pattern. A switchable IBM MQ fallback kept existing consumers working during the cutover.',
      },
      {
        term: 'Design choice',
        desc: 'Manual acknowledgement: a message is deleted only after the database commit, so a crash causes a retry, not a lost event.',
      },
    ],
    tags: ['SQS FIFO', 'ECS Fargate', 'Terraform'],
    badge: 'MQ → SQS FIFO',
    diagram: 'aws',
  },
  {
    id: 'forms',
    tab: 'Case 03',
    tabLong: 'modernisation',
    color: 'var(--blue)',
    tabText: '#fff',
    when: '2024–2026 · Associate',
    title: 'Breaking a legacy Oracle Forms platform into 14 Java services',
    summary:
      'A case management platform rebuilt as 5 experience-layer and 9 domain-layer Spring Boot services, with its business rules rewritten as testable service code.',
    metric: { value: '20–40%', label: 'faster responses on frequently used APIs' },
    details: [
      { term: 'Problem', desc: 'Business rules lived inside Oracle Forms and PL/SQL, hard to test and harder to change.' },
      {
        term: 'What I did',
        desc: 'Moved the rules into Spring Boot service layers, built the data access on Spring JDBC, and tuned the SQL with joins, pagination and indexed access paths.',
      },
      {
        term: 'Quality',
        desc: 'Global exception handling with consistent HTTP mapping cut recurring QA defects by 20–30%. Coverage held above 80%.',
      },
    ],
    tags: ['Spring Boot', 'Spring JDBC', 'Oracle'],
    badge: '14 services',
    diagram: 'forms',
  },
  {
    id: 'perf',
    tab: 'Case 04',
    tabLong: 'performance',
    color: 'var(--oracle)',
    tabText: '#fff',
    when: '2025 · Associate',
    title: 'A business-critical flow timing out after 3 minutes',
    summary:
      'A slow endpoint was tripping production gateway timeouts. I traced it through the UI, experience and domain layers down to the query.',
    metric: { value: '92%', label: 'faster, from 3 minutes to about 15 seconds' },
    details: [
      {
        term: 'Symptom',
        desc: 'Gateway timeouts on one flow, reproducible with a specific filter. Result sets of 15k rows in test and 25k+ in pre-production.',
      },
      {
        term: 'Isolating it',
        desc: 'HAR traces to find the slow call, then timing each hop to separate transport cost from database cost.',
      },
      {
        term: 'Fix',
        desc: 'Paged data retrieval with indexed lookups, so the query returns a bounded page instead of the whole result set.',
      },
    ],
    tags: ['SQL', 'Oracle', 'Pagination'],
    badge: '92% faster',
    diagram: 'perf',
  },
]

export const sideBuilds = [
  {
    tab: 'GenAI · shipped',
    title: 'Defect-triage agent',
    body: 'Drafts root-cause summaries from recurring defect patterns. Triage went from about a day to minutes across 25+ defects, and every draft goes through a human before anyone acts on it.',
    log: [
      [{ t: '> triage DEF-2291' }],
      [{ t: 'reading UI, API and PL/SQL paths…' }],
      [{ t: 'match', k: 'ok' }, { t: ' 3 similar past defects' }],
      [{ t: 'draft RCA ready', k: 'hl' }, { t: ' → ' }, { t: 'awaiting human review', k: 'warn' }],
    ],
  },
  {
    tab: 'MCP · shipped',
    title: 'Nexus IQ vulnerability agent',
    body: 'An autonomous agent that reads Nexus IQ scan results over MCP with least-privilege access, applies the recommended fix versions on its own, and stops to ask a human before touching a critical upgrade.',
    log: [
      [{ t: '> scan policy-admin' }],
      [{ t: '4 vulnerable components found' }],
      [{ t: 'applied', k: 'ok' }, { t: ' 3 recommended versions' }],
      [{ t: '1 critical', k: 'hl' }, { t: ' → ' }, { t: 'waiting for human approval', k: 'warn' }],
    ],
  },
  {
    tab: 'Java 21 · next build',
    title: 'A web server from raw sockets',
    body: 'An HTTP server in plain Java 21, built to see exactly what Spring Boot and Tomcat do for me. Coming soon on GitHub.',
    log: [
      [{ t: 'ServerSocket :8080' }],
      [{ t: 'pool core=10 max=18 queue=200' }],
      [{ t: '200', k: 'ok' }, { t: ' GET / · virtual thread' }],
      [{ t: 'rejected', k: 'warn' }, { t: ' task 219 · AbortPolicy' }],
    ],
  },
] as const

export const stack = [
  {
    group: 'Backend',
    color: 'var(--spring)',
    items: [['Java 21', 'daily'], ['Spring Boot'], ['Spring MVC'], ['Spring Data JPA'], ['Hibernate'], ['REST · SOAP'], ['Apache CXF']],
  },
  {
    group: 'Cloud',
    color: 'var(--aws)',
    items: [['AWS', 'certified'], ['SQS FIFO · DLQ'], ['ECS Fargate'], ['S3'], ['API Gateway'], ['Terraform'], ['Docker']],
  },
  {
    group: 'Data',
    color: 'var(--oracle)',
    items: [['Oracle'], ['SQL tuning'], ['Spring JDBC'], ['Indexing'], ['Pagination'], ['UCP pooling']],
  },
  {
    group: 'Delivery',
    color: 'var(--blue)',
    items: [['JUnit 5 · Mockito'], ['Maven'], ['Jenkins · CI/CD'], ['Git'], ['SAFe Agile'], ['Multithreading'], ['Claude · MCP agents', 'certified'], ['Angular', 'basics']],
  },
] as const

export const offClock = {
  text: "I'm usually the one behind the camera. Wildlife when I can get out of the city, friends when I can't, always with something loud playing.",
  exif: ['f/2.8', '1/1000s', 'ISO 200'],
}

// Public web copy of the resume: no phone number, client name kept out.
export const resume = {
  pdf: 'resume/Kadam_Pramodh_Resume.pdf',
  image: (w: 1100 | 2200) => `resume/resume-p1-${w}.webp`,
  width: 2200,
  height: 3112,
  updated: 'December 2026',
}

// Messages from the contact form are forwarded to the inbox by FormSubmit (formsubmit.co).
export const contactEndpoint = `https://formsubmit.co/ajax/${profile.email}`

export const now = [
  { label: 'Currently building', value: 'An HTTP server from raw sockets in Java 21', icon: 'braces' as const },
  { label: 'Currently learning', value: 'Java concurrency in depth, and Angular for full stack', icon: 'bolt' as const },
  { label: 'Inbox', value: 'Open to backend roles · replies within a day', icon: 'arrow' as const },
]

export const journey = [
  { when: '2019', title: 'Started a B.Tech in Computer Science', detail: 'Avanthi Institute of Engineering & Technology' },
  { when: 'May 2023', title: 'Graduated', detail: 'B.Tech, Computer Science and Engineering' },
  { when: 'May 2024', title: 'Joined Accenture', detail: 'Associate Software Engineer, backend Java' },
  { when: '2026', title: 'AWS Certified Cloud Practitioner', detail: 'Amazon Web Services' },
  { when: 'Jun 2026', title: 'Promoted to Analyst', detail: 'Packaged App Development Analyst' },
  { when: 'Dec 2026', title: 'Claude Certified Architect – Foundations', detail: 'Anthropic' },
  { when: 'Now', title: 'Open to backend roles', detail: 'Hyderabad, or remote' },
]

// What a team gets, said from their side: their problem, what I do about it, and the proof.
export const benefits = [
  {
    problem: 'Our old Java service is slow and nobody wants to touch it.',
    fix: 'I modernise it without breaking your clients.',
    proof: 'Java 8 to 21, startup 67% faster, 3 SOAP consumers with nothing to change',
    color: 'var(--spring)',
  },
  {
    problem: 'Our pages time out and users complain.',
    fix: 'I find why it is slow, and fix that.',
    proof: 'A 3-minute search cut to about 15 seconds',
    color: 'var(--oracle)',
  },
  {
    problem: 'Production broke and nobody knows why.',
    fix: 'I trace it to the real cause and prove it.',
    proof: 'ORA-17273 commit failures traced to the connection pool in 1 day',
    color: 'var(--blue)',
  },
  {
    problem: 'Our logs are so noisy we miss real errors.',
    fix: 'I cut the noise so problems stand out.',
    proof: '25.4 million log lines a day down to 8,230',
    color: 'var(--note)',
  },
  {
    problem: 'Security fixes keep piling up.',
    fix: 'I automate the routine ones and keep a human on the critical ones.',
    proof: 'A Nexus IQ vulnerability agent built over MCP',
    color: 'var(--aws)',
  },
] as const
