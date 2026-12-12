// ─────────────────────────────────────────────────────────────────────────────
// All site copy lives here, so words can change without touching layout code.
// Sources of truth: Resume v9 (Dec 2026), brickbybrickops.com public
// project pages, and Aamir's project docs.
// Rules: nothing invented, no em dashes, outcome first, no filler.
// ─────────────────────────────────────────────────────────────────────────────

export const links = {
  email: 'aamirali1211@gmail.com',
  phone: '(972) 214-4380',
  phoneHref: 'tel:+19722144380',
  linkedin: 'https://www.linkedin.com/in/aamirnali/',
  github: 'https://github.com/aamirprinceali',
  resume: '/Aamir-Ali-Resume.pdf',
  practice: 'https://brickbybrickops.com',
  receptionist: 'https://askaireceptionist.com',
  practiceTools: 'https://brickbybrickops.com/tools',
  practiceProjects: 'https://brickbybrickops.com/projects',
  booking:
    'https://calendar.google.com/calendar/appointments/schedules/AcZssZ2_cAqBz1X8swu4P4EDKS5rFfR-RtTByScJiaGaE6utGysncTxUpZbB_pfW-azdpyjW1sSCg17D',
}

// Homepage sections, in reading order. Used by the nav (to highlight where
// you are) and the footer.
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'fit', label: 'Role fit' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// ── Hero ─────────────────────────────────────────────────────────────────────
export const hero = {
  title: 'Operations & AI Automation',
  lead: 'I run onboarding and customer operations, and I build the AI agents, automations and dashboards the team runs on. One of them cut a 30-40 minute review to 10.',
  // `icon` names the small icon beside each line (drawings live in components/site/icons.ts)
  roles: [
    { icon: 'Briefcase', text: 'Onboarding & Operations Analyst, Covered Care' },
    { icon: 'Blocks', text: 'Founder, Brick by Brick Ops' },
  ],
  location: 'Plano, TX · Open to remote',
}

// ── The short version (homepage pitch) ───────────────────────────────────────
// An elevator pitch: no statistics here on purpose. The numbers live in the
// Experience section and the résumé.
export const pitch = {
  title: 'The short version',
  // First paragraph is set large, like the opening of a magazine feature
  opener:
    'My first job in this field was answering the phone at a recovery center. The people calling were families having one of the hardest days of their lives, and a missed follow-up had real consequences for them.',
  paragraphs: [
    'I have carried that into every job since. Behind every application, ticket and follow-up there is a person waiting on an answer, and I work like it.',
    'Since then I have been promoted, built a team and led it, and taken over onboarding at a healthcare fintech company, where I lead the analysts and own the process from the first application to a live customer.',
    'I am comfortable on both sides of the work. Put me in front of a client and I will earn their trust. Put me behind the scenes and I will find what is slowing the team down, fix it, write it down, and build the dashboard or AI tool that keeps it fixed.',
    'That last part is where AI comes in. I build agents and automations for the slow, repeated steps, and I keep a person on the final call.',
    'Onboarding, implementation, AI automation, customer operations, leading a team. If the job is getting people from interested to up and running without dropping anyone on the way, that is my kind of work.',
  ],
}

// Quick facts beside the pitch (no numbers)
export const glance = [
  { k: 'Now', icon: 'Briefcase', v: 'Onboarding & Operations Analyst at Covered Care. Founder of Brick by Brick Ops.' },
  { k: 'Good fit for', icon: 'Target', v: 'Onboarding, implementation, customer operations and AI automation roles, as a team lead or manager too.' },
  { k: 'Builds with', icon: 'Wrench', v: 'Claude Code, ChatGPT, Gemini, n8n, Twilio and Supabase.' },
  { k: 'Works', icon: 'ArrowLeftRight', v: 'Client-facing and behind the scenes.' },
  { k: 'Based', icon: 'MapPin', v: 'Plano, Texas. Open to remote.' },
]

// ── How I put AI to work (homepage) ──────────────────────────────────────────
// The rules, agents, tools and certificates shown here are the same ones on
// /about and /projects; only the heading and one-line summary are new.
export const aiHome = {
  title: 'How I put AI to work',
  deck: 'I use AI to get real operational work done faster, with a person checking the result.',
  // One icon per rule in aiWork.rules (about.ts), in the same order
  ruleIcons: ['ScanSearch', 'Link2', 'UserCheck'],
}

// ── What are you hiring for? (homepage role picker) ──────────────────────────
// Each role shows the part of the résumé that matches it. Every proof line is
// a résumé bullet in shorter words: nothing new is claimed.
export interface Fit {
  role: string
  icon: string
  lead: string
  proof: string[]
  more: { href: string; label: string }
}

export const fits: Fit[] = [
  {
    role: 'AI automation',
    icon: 'Sparkles',
    lead: 'I find the slow, repeated step, build the agent or automation for it, and keep a person on the final call.',
    proof: [
      'Built an AI agent that cut an operational review from 30-40 minutes to 10.',
      'Automated document follow-ups took stalled applications reaching activation from 16% to 62%.',
      'Built CRM-integrated email, SMS and call workflows at HelloHero, using AI tools in the design and reviewing every output before use.',
      'Built KPI reporting and task dashboards on Azure and internal data.',
      'I build with AI coding tools and check what they produce before anyone relies on it.',
    ],
    more: { href: '/about#ai', label: 'How I use AI at work' },
  },
  {
    role: 'Onboarding',
    icon: 'ClipboardCheck',
    lead: 'This is my job today. I own merchant onboarding from the first application review through activation.',
    proof: [
      'Cut onboarding turnaround from 8 days to 1.',
      'A 92% conversion rate across 60+ merchants and 100+ locations a month.',
      'Automated document follow-ups took stalled applications reaching activation from 16% to 62%.',
    ],
    more: { href: '/about#roles', label: 'Read the Covered Care story' },
  },
  {
    role: 'Implementation',
    icon: 'Rocket',
    lead: 'Different title, same work: getting a new customer set up, compliant and live, with every team that touches the handoff.',
    proof: [
      'Collect contracts, ACH forms and applications with aggregator partners, through to activation.',
      'Work with Finance, Compliance, Sales, Product and Development to improve the process and the internal CRM.',
      'Built CRM-integrated email, SMS and call workflows at HelloHero.',
      'Wrote the SOPs and training resources the team runs on.',
    ],
    more: { href: '/about#systems', label: 'See the systems I use' },
  },
  {
    role: 'Customer operations',
    icon: 'Headset',
    lead: 'I started on the phones and I still think like the person on the other end of the call.',
    proof: [
      'A 99% quality audit score at Hazel Health.',
      'Ranked among top performers in call volume and conversion.',
      'Guided clients and families through sensitive admissions decisions at Lighthouse Recovery.',
      'Set service levels and escalation protocols at HelloHero.',
    ],
    more: { href: '/about#skills', label: 'See every skill, explained' },
  },
  {
    role: 'Leading a team',
    icon: 'Users',
    lead: 'I have built a team, led one, and done the job I ask people to do.',
    proof: [
      'Lead two onboarding analysts: workload, training and quality reviews.',
      'Built and led an operations and care coordination team at HelloHero.',
      'Wrote the SOPs, KPI framework, service levels and escalation paths so expectations are on paper.',
      'Promoted from Enrollment Coordinator to Advisor on performance.',
    ],
    more: { href: '/about#leading', label: 'What I am like to work with' },
  },
]

// ── Top three projects (homepage cards) ──────────────────────────────────────
// Each card opens its full write-up on the projects page.
export const topProjects = [
  {
    title: 'Merchant review agent',
    icon: 'Bot',
    kind: 'AI agent · Covered Care',
    pitch:
      'An AI agent that does the first pass of every merchant review: customer reviews, complaints, the website, pricing and domain records. Every finding links to its source, and a 30-40 minute task now takes 10.',
    image: { src: '/images/ops-review-agent.webp', alt: 'Merchant review report for a fictional dental practice with a suggested outcome and summary of checks.' },
    note: 'Fictional sample merchant',
    href: '/projects#work-merchant-review-agent',
  },
  {
    title: 'Onboarding command center',
    icon: 'ChartColumn',
    kind: 'Reporting system · Covered Care',
    pitch:
      'The team’s daily operating view. KPIs, funnels and time to activate in one place, with every figure traceable to the merchants behind it.',
    image: { src: '/images/onboarding-reporting.webp', alt: 'Onboarding reporting overview with KPI tiles above a status mix chart.' },
    note: 'Fictional sample data',
    href: '/projects#work-onboarding-reporting-and-command-center',
  },
  {
    title: 'Ask AI Receptionist',
    icon: 'PhoneCall',
    kind: 'Live service · Built and run by me',
    pitch:
      'An AI phone receptionist for small businesses. It answers the call, takes the caller’s details and sends them to the owner. I built the voice engine, the site and the business around it.',
    image: { src: '/images/projects/ask-ai-receptionist.jpg', alt: 'Home page of askaireceptionist.com, the AI phone receptionist service.' },
    note: '',
    href: '/projects#build-ask-ai-receptionist',
  },
]

// Four results from the résumé (v9). `note` is the before figure.
export const ledger = [
  { label: 'Merchant onboarding turnaround', value: '1 day', note: 'from 8 days' },
  { label: 'Onboarding conversion rate', value: '92%', note: '60+ merchants a month' },
  { label: 'Stalled applications activated', value: '62%', note: 'from 16%' },
  { label: 'Quality audit score', value: '99%', note: 'Hazel Health' },
]

// ── Featured work (three, large screenshots) ──────────────────────────
export interface CaseStudy {
  title: string
  context: string
  problem: string
  built: string
  result: string
  tags: string[]
  // caption: shown under the screenshot (used to flag sample data)
  image: { src: string; alt: string; width: number; height: number; caption?: string }
  link?: { href: string; label: string }
}

// Employer tools are shown with fictional sample data only: no real merchants,
// people, figures, or internal links.
export const featured: CaseStudy[] = [
  {
    title: 'Onboarding reporting and command center',
    context: 'Covered Care · Internal reporting system',
    problem:
      'Onboarding data lived in exports, spreadsheets, and chat threads. There was no single view of the queue and no way to trace a number back to its source.',
    built:
      'A reporting system on onboarding exports and Microsoft SQL Server data in Azure. KPIs, funnels, and time to activate by path, vertical, and source, with data-health checks that reconcile every figure and drill-through to the merchants behind it. Around it: a work hub, activation tracking, the SOP library, and an operations agent that answers process questions from team documentation.',
    result:
      'The team’s daily operating view, used to find bottlenecks and hold turnaround as application volume grows.',
    tags: ['JavaScript', 'SQL Server', 'Azure', 'KPI reporting'],
    image: {
      src: '/images/onboarding-reporting.webp',
      alt: 'Onboarding reporting overview with KPI tiles for applications, pipeline, active merchants, locations, time to activate, holds, and losses, above a status mix chart.',
      width: 1600,
      height: 1000,
      caption: 'Shown with fictional sample data. Branding removed.',
    },
  },
  {
    title: 'Merchant review agent',
    context: 'Covered Care · AI tool for Compliance',
    problem:
      'Every merchant needs an operational review before approval. Done by hand, that meant a stack of browser tabs per merchant and results that varied by reviewer.',
    built:
      'An agent that runs the full check: Google, Yelp, and Trustpilot reviews, CFPB complaints, a capture of every page of the merchant’s website, the requested financing amount against actual and average procedure costs, and domain registration and age. It then drafts the review write-up.',
    result:
      'Operational review time went from 30-40 minutes to 10. Every finding carries its evidence and source link, anything it cannot verify is flagged, and the analyst makes the final call.',
    tags: ['JavaScript', 'Supabase', 'Google Places API', 'Web scraping'],
    image: {
      src: '/images/ops-review-agent.webp',
      alt: 'Merchant review report for a fictional dental practice, with a suggested outcome, confidence level, section navigation, and an executive summary of website, review, pricing, and registration checks.',
      width: 1600,
      height: 1000,
      caption: 'Shown with a fictional sample merchant.',
    },
  },
  {
    title: 'Managr',
    context: 'Web app · Sober living operations',
    problem:
      'A treatment facility running several sober living homes had no single view of residents, required tasks, and house activity.',
    built:
      'One dashboard across every home: residents, chores, medications, drug tests, incidents, messaging, calendars, and reminders, with separate views for the owner and each house manager.',
    result: 'Designed from years of working inside these homes, around how the facility actually runs.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    image: {
      src: '/images/managr.webp',
      alt: 'Managr dashboard with occupancy across four homes, flagged residents, overdue drug tests, and nightly report status.',
      width: 1400,
      height: 790,
      caption: 'Shown with demo data.',
    },
  },
]

// ── Projects I built and run (six, each with a screenshot) ───────────────────
// Private dashboards are shown with sample data only.
export interface Build {
  slug: string
  title: string
  kind: string
  summary: string
  built: string
  tags: string[]
  image: { src: string; alt: string; caption?: string }
  link?: { href: string; label: string }
}

export const builds: Build[] = [
  {
    slug: 'ask-ai-receptionist',
    title: 'Ask AI Receptionist',
    kind: 'Live service',
    summary:
      'A done-for-you AI phone receptionist for small businesses. It answers the call, takes the caller’s details and sends them to the owner.',
    built:
      'I built the site to be found on Google and in AI search. One content list produces a page for each industry, plus the sitemap and the llms.txt file AI assistants read.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Motion'],
    image: {
      src: '/images/projects/ask-ai-receptionist.jpg',
      alt: 'Home page of askaireceptionist.com, the AI phone receptionist service.',
    },
    link: { href: 'https://askaireceptionist.com', label: 'askaireceptionist.com' },
  },
  {
    slug: 'synapse-os',
    title: 'Synapse OS',
    kind: 'Voice AI engine',
    summary:
      'The engine behind the receptionist. It answers inbound calls, handles common questions, qualifies the caller, books a consult and hands off to a person.',
    built:
      'One core engine with a swappable script pack per industry, so a new business type needs new words, not new code. If a caller sounds distressed, the call goes straight to a human.',
    tags: ['Node.js', 'Voice AI', 'Fly.io'],
    image: {
      src: '/images/projects/synapse-os.jpg',
      alt: 'Synapse OS dashboard showing calls handled by the AI receptionist.',
      caption: 'Shown with sample data.',
    },
  },
  {
    slug: 'brick-by-brick',
    title: 'Brick by Brick Ops',
    kind: 'Consulting practice',
    summary:
      'My consulting practice. I set up the systems small businesses run on: lead follow-up, scheduling, reporting and AI tools.',
    built:
      'I designed and built the site, the blog, and two free tools: a website grader that scores any homepage in about 20 seconds, and a calculator for revenue lost to missed calls.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'Cloudflare'],
    image: {
      src: '/images/projects/brick-by-brick.jpg',
      alt: 'Home page of brickbybrickops.com, Aamir’s consulting practice.',
    },
    link: { href: 'https://brickbybrickops.com', label: 'brickbybrickops.com' },
  },
  {
    slug: 'mission-control',
    title: 'Mission Control',
    kind: 'Personal command hub',
    summary:
      'One screen for every project I run: status, progress, next step, and the AI agents working on each one.',
    built:
      'A scanner inventories the machine, a live feed tracks each agent, and every AI coding session logs its own progress when it wraps up, so the board stays current without manual updates.',
    tags: ['React', 'Vite', 'Node.js', 'Tailwind', 'cmdk'],
    image: {
      src: '/images/projects/mission-control.jpg',
      alt: 'Mission Control home screen listing projects with status and next steps.',
      caption: 'Shown with sample data.',
    },
  },
  {
    slug: 'recovery-house-finder',
    title: 'Recovery House Finder',
    kind: 'National directory · Co-founder',
    summary:
      'A directory of sober living homes and treatment facilities across the US. It is free for anyone looking for help.',
    built:
      'I run the product: the pipeline that collects and checks each listing against its source, and the state, city and facility pages built from that data.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Python', 'Vercel'],
    image: {
      src: '/images/projects/recovery-house-finder.jpg',
      alt: 'Home page of recoveryhousefinder.com, a directory of recovery housing and treatment.',
    },
    link: { href: 'https://recoveryhousefinder.com', label: 'recoveryhousefinder.com' },
  },
  {
    slug: 'social-supply',
    title: 'Social Supply Co',
    kind: 'Local rental business',
    summary: 'Party and event rentals for North Dallas: tables, chairs, linens and canopies.',
    built:
      'I set up the whole operation: the catalog and pricing, the rental contract and policies, the marketplace listings, and a site built for local search.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Local SEO'],
    image: {
      src: '/images/projects/social-supply.jpg',
      alt: 'Home page of the Social Supply Co party rental site.',
    },
  },
]

// ── Earlier projects (compact list, no screenshots) ─────────────────────────────
export interface ProjectRow {
  title: string
  desc: string
  tech: string
  href?: string
  linkLabel?: string
}

export const moreProjects: ProjectRow[] = [
  {
    title: 'Prospect',
    desc: 'Job search CRM with a pipeline board, daily focus list, follow-up reminders, and interview prep.',
    tech: 'React · TypeScript · Vite',
    href: 'https://github.com/aamirprinceali/NextRound',
    linkLabel: 'Code',
  },
  {
    title: 'ScheduleHero',
    desc: 'Scheduling tool that replaced a team’s shared Google Sheets.',
    tech: 'Next.js · Zustand',
    href: 'https://github.com/aamirprinceali/schedulehero',
    linkLabel: 'Code',
  },
  {
    title: 'HomeBase',
    desc: 'Family organizer with shared tasks, schedules, and real-time sync.',
    tech: 'React Native · Firebase',
    href: 'https://github.com/aamirprinceali/HomeBase',
    linkLabel: 'Code',
  },
  {
    title: 'First portfolio',
    desc: 'Hand-built space-themed portfolio in plain HTML, CSS, and JavaScript.',
    tech: 'HTML · CSS · JavaScript',
  },
]

// ── Agents & automations (compact list) ──────────────────────────────────────
export interface Agent {
  name: string
  icon: string
  does: string
  href?: string
}

export const agents: Agent[] = [
  {
    name: 'Merchant review agent',
    icon: 'ShieldCheck',
    does: 'Checks reviews, website, phone numbers and addresses for fraud indicators. Review time: 30-40 minutes down to 10.',
  },
  {
    name: 'Operations Q&A agent',
    icon: 'MessagesSquare',
    does: 'Answers team process questions from the SOP library, inside the reporting dashboard.',
  },
  {
    name: 'Website grader',
    icon: 'Gauge',
    does: 'Grades any homepage on findability, speed, trust, and local and AI search, quoting the page for every finding.',
    href: 'https://brickbybrickops.com/tools',
  },
  {
    name: 'Blog content agent',
    icon: 'PenLine',
    does: 'Researches search demand, drafts two options in a trained voice, and publishes the one I approve.',
  },
  {
    name: 'AI phone receptionist',
    icon: 'PhoneCall',
    does: 'Answers calls, takes details, books consults and hands distressed callers to a person.',
    href: 'https://askaireceptionist.com',
  },
  {
    name: 'Session wrap-up',
    icon: 'GitCommitHorizontal',
    does: 'Commits code, updates handoff notes, and logs progress to Mission Control at the end of every coding session.',
  },
]

export const stack = ['Claude Code', 'ChatGPT', 'Gemini', 'n8n', 'Twilio', 'Supabase', 'Vercel', 'Cloudflare']

// ── Experience (Résumé v9, wording kept) ─────────────────────────────────────
export interface Role {
  title: string
  company: string
  dates: string
  note?: string
  bullets: string[]
}

export const roles: Role[] = [
  {
    title: 'Onboarding & Operations Analyst',
    company: 'Covered Care',
    dates: 'May 2026 to present',
    bullets: [
      'Own merchant onboarding across direct and aggregator channels, from application review through activation, supporting 60+ merchants and 100+ locations monthly with a 92% conversion rate.',
      'Cut onboarding turnaround from 8 days to 1 day (87.5%) through workflow improvements. Built KPI reporting and task management dashboards using Azure and internal data to track performance and priorities.',
      'Improved document collection through automated follow-ups, increasing the share of stalled applications reaching activation from 16% to 62%.',
      'Lead two onboarding analysts across workload allocation, training, and quality reviews. Built SOPs and training resources to establish clear procedures and team accountability.',
      'Partner with aggregators to collect ACH forms, contracts, and merchant applications. Work across Finance, Compliance, Sales, Product, and Development to meet compliance requirements and improve processes and the internal CRM.',
      'Built an AI-powered Ops Agent to assess merchant reviews, website functionality, phone numbers, and addresses for fraud indicators, cutting operational review time from 30-40 minutes to 10 minutes.',
    ],
  },
  {
    title: 'Enrollment Operations Manager',
    company: 'HelloHero',
    dates: 'Sep 2025 to May 2026',
    bullets: [
      'Led enrollment operations from referral through service activation, aligning client services and care coordination to keep a high-volume program running consistently.',
      'Built and led an operations and care coordination team, establishing SOPs, KPI frameworks, service-level agreements, and escalation protocols to guide performance.',
      'Built CRM-integrated email, SMS, and call workflows to improve engagement and reduce drop-off. Used AI tools to support workflow design and reviewed outputs before use.',
      'Managed external program partner relationships, resolving service bottlenecks and coordinating internal teams to maintain clear communication and timely follow-through.',
    ],
  },
  {
    title: 'Enrollment Advisor',
    company: 'Hazel Health',
    dates: 'Mar 2024 to Sep 2025',
    note: 'Promoted from Enrollment Coordinator',
    bullets: [
      'Ranked among top performers in call volume and conversion, turning inbound leads and referrals into confirmed appointments through focused outreach and client guidance.',
      'Earned a 99% quality audit score through accurate information, empathetic communication, and clear guidance for clients navigating a multi-step onboarding process.',
      'Managed CRM records and follow-up schedules, documenting client interactions and coordinating next steps to maintain an organized pipeline from first contact through appointment booking.',
      'Promoted from Enrollment Coordinator to Advisor for strong performance, expanding responsibility for client relationships, case coordination, and follow-through.',
    ],
  },
  {
    title: 'Admissions Coordinator',
    company: 'Lighthouse Recovery',
    dates: 'Apr 2023 to Mar 2024',
    bullets: [
      'Conducted structured needs assessments across high-volume admissions inquiries, identifying individual needs and connecting prospective clients with appropriate programs.',
      'Guided clients and families through sensitive decisions, explaining service options, addressing concerns, and helping them understand requirements and next steps.',
      'Coordinated with clinical, housing, and insurance teams to resolve admissions requirements and support an organized transition into care.',
      'Managed the pipeline from inquiry through admission, maintaining complete CRM documentation, timely follow-up, and clear handoffs throughout the client journey.',
    ],
  },
]

// Skills from the résumé. `icon` names the small icon beside each group title.
export const skillGroups = [
  {
    label: 'Core',
    icon: 'Compass',
    items: [
      'Customer Service & Experience',
      'Client Onboarding & Lifecycle Management',
      'Team Leadership & Performance Management',
      'Operations Process Design & SOPs',
      'CRM & Pipeline Management',
      'Workflow & Systems Optimization',
      'Cross-Functional Collaboration',
      'KPI Reporting & Performance Analysis',
      'Quality Assurance & Compliance',
      'Merchant & Aggregator Onboarding',
      'AI Tools & Workflow Automation',
      'AI-Assisted Tool Development',
      'Data-Driven Decision Making',
      'Problem Solving & Conflict Resolution',
      'Scheduling & Workflow Coordination',
      'Time & Priority Management',
      'Adaptability in Fast-Paced Environments',
    ],
  },
  { label: 'CRM & Support', icon: 'Users', items: ['Salesforce', 'HubSpot', 'Zoho', 'Airtable', 'Zendesk', 'Custom CRM'] },
  { label: 'Data & Cloud', icon: 'Database', items: ['Microsoft Azure', 'SQL Server (basic queries)', 'Google Analytics', 'Supabase'] },
  { label: 'AI & Automation', icon: 'Sparkles', items: ['Claude Code', 'ChatGPT', 'Gemini', 'n8n', 'Twilio', 'Perplexity', 'Microsoft Copilot'] },
  { label: 'Development & Web', icon: 'Code', items: ['GitHub', 'Vercel', 'Cloudflare'] },
  { label: 'Operations & Collaboration', icon: 'Workflow', items: ['Jira', 'Miro', 'Notion', 'ConnectTeam', 'Slack', 'Teams', 'Zoom', 'Calendly'] },
  { label: 'Productivity & Documents', icon: 'FileText', items: ['Excel', 'PowerPoint', 'Outlook', 'SharePoint', 'Google Workspace', 'Foxit'] },
  { label: 'Phone, EHR & Design', icon: 'Phone', items: ['Aircall', 'CloudTalk', 'Heymarket', 'InSync', 'Canva', 'Gamma'] },
]

export const education = [
  { title: 'B.S. Neuroscience', place: 'University of Texas at Dallas', year: '2016' },
  { title: 'Associate of Science', place: 'Collin College', year: '2011' },
]

export const certifications = [
  'Google AI: AI Fundamentals',
  'Google AI: AI for Brainstorming & Planning',
  'Google AI: AI for Research & Insights',
]
