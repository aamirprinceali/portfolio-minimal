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

// ── Hero ─────────────────────────────────────────────────────────────────────
// No statistics here on purpose: the opening screen says what I do, and the
// numbers stay inside each role in the Experience section.
export const hero = {
  title: 'Operations & AI Automation',
  lead: 'I run merchant onboarding and customer operations, and I build the software that work depends on, from reporting systems to AI agents. I have done that work from the admissions phones to leading a team, across healthcare fintech, health tech and behavioral health.',
  // `icon` names the small icon beside each line (drawings live in components/site/icons.ts)
  roles: [
    { icon: 'Briefcase', text: 'Onboarding Operations Supervisor, Covered Care' },
    { icon: 'Blocks', text: 'Founder, Brick by Brick Ops' },
  ],
  location: 'Plano, TX · Open to remote',
}

// ── About (homepage summary) ─────────────────────────────────────────────────
// The only summary on the site. No statistics: it is here to make someone
// want to read the About page, the experience and the projects.
export const pitch = {
  title: 'About',
  // First paragraph is set large, like the opening of a magazine feature
  opener:
    'My first job in this field was answering the phone at a recovery center, for families on one of the hardest days of their lives.',
  paragraphs: [
    'Today I run merchant onboarding at a healthcare fintech company and build the software my team works in, including an AI agent that takes the first pass at every merchant review.',
    'The years between taught me this work from every seat. I have taken the calls, managed the pipeline, been promoted on performance, built a team and led it, and written the procedures it ran on. I have guided families through admissions decisions and worked through a merchant’s paperwork with Finance and Compliance, and in both the job was to get someone to a clear next step.',
    'Leading people has been part of that for some time. At HelloHero I built an operations and care coordination team and set the procedures, measures and escalation paths it worked by. At Covered Care I train the onboarding analysts and review their work.',
    'When a process is slow I map it and write it down, then build what keeps it fixed. Often that is an AI agent that does the first pass and leaves the decision with a person. Because I have done this work from the phones up, the tools I build fit the way the work is actually done.',
    'On my own time I built an AI phone receptionist for small businesses and the voice engine behind it, and I run a small consulting practice. That work is below.',
    'In each of those roles someone was waiting on an answer, and I have built my work around getting it to them.',
  ],
}

// Three lines on the kinds of work I do, each with its icon
export const whatIDo = [
  {
    icon: 'ClipboardCheck',
    head: 'Operations',
    body: 'Onboarding, implementation and customer operations, from the first application to a customer who is live and looked after.',
  },
  {
    icon: 'Bot',
    head: 'AI and software',
    body: 'AI agents, and the automations and reporting around them. I design and build them myself, and a person keeps the final call.',
  },
  {
    icon: 'Users',
    head: 'Leadership',
    body: 'Leading a team day to day, and writing the procedures and measures it runs on.',
  },
]

// Quick facts beside the summary (no numbers)
export const glance = [
  { k: 'Now', icon: 'Briefcase', v: 'Onboarding Operations Supervisor at Covered Care. Founder of Brick by Brick Ops.' },
  { k: 'Background', icon: 'Award', v: 'B.S. in Neuroscience, University of Texas at Dallas.' },
  { k: 'Builds with', icon: 'Wrench', v: 'Claude Code, ChatGPT, Gemini, n8n, Twilio and Supabase.' },
  { k: 'Based', icon: 'MapPin', v: 'Plano, Texas. Open to remote.' },
]

// ── Selected work (four featured projects) ───────────────────────────────────
// Shown as short previews on the homepage and as full write-ups at the top of
// the projects page. Three are live products of my own; one runs at my job and
// is shown with a fictional sample only.
export interface Selected {
  slug: string
  title: string
  icon: string
  kind: string
  // Homepage preview: two or three sentences, no numbers
  blurb: string
  // Projects page: the fuller account, as labelled parts
  detail: { k: string; v: string }[]
  tags: string[]
  image: { src: string; alt: string; caption?: string }
  link?: { href: string; label: string }
}

export const selected: Selected[] = [
  {
    slug: 'ask-ai-receptionist',
    title: 'Ask AI Receptionist',
    icon: 'PhoneCall',
    kind: 'Live service',
    blurb:
      'An AI phone receptionist for small businesses. It answers the call, takes the caller’s details and sends them to the owner. I built the voice engine, the website and the service around it.',
    detail: [
      {
        k: 'What it is',
        v: 'A done-for-you AI phone receptionist for small businesses. It answers the call, takes the caller’s details and sends them to the owner.',
      },
      {
        k: 'What I built',
        v: 'The whole service: the voice engine that takes the calls, the website, and the content system behind it. One content list produces a page for each industry, along with the sitemap and the llms.txt file AI assistants read, so the site can be found on Google and in AI search.',
      },
      { k: 'Where it stands', v: 'Live and open to customers at askaireceptionist.com.' },
    ],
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
    icon: 'Sparkles',
    kind: 'Voice AI engine',
    blurb:
      'The engine behind the receptionist. It answers inbound calls, handles common questions, qualifies the caller, books a consult and hands off to a person.',
    detail: [
      {
        k: 'What it is',
        v: 'The voice engine behind Ask AI Receptionist. It answers inbound calls, handles common questions, qualifies the caller, books a consult and hands off to a person.',
      },
      {
        k: 'What I built',
        v: 'One core engine with a swappable script pack for each industry, so a new kind of business needs new words and no new code. A caller who sounds distressed goes straight to a person.',
      },
      { k: 'Where it stands', v: 'Deployed, and running the calls behind Ask AI Receptionist.' },
    ],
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
    icon: 'Blocks',
    kind: 'Consulting practice',
    blurb:
      'My consulting practice for small businesses. I designed and built the site, its blog and two free tools: a website grader and a missed-call calculator.',
    detail: [
      {
        k: 'What it is',
        v: 'My consulting practice. I set up the systems small businesses run on: lead follow-up, scheduling, reporting and AI tools. It is separate from my employer.',
      },
      {
        k: 'What I built',
        v: 'The site, the blog, and two free tools: a website grader that scores any homepage and quotes the page for every finding, and a calculator for revenue lost to missed calls.',
      },
      { k: 'Where it stands', v: 'Live at brickbybrickops.com.' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'Cloudflare'],
    image: {
      src: '/images/projects/brick-by-brick.jpg',
      alt: 'Home page of brickbybrickops.com, Aamir’s consulting practice.',
    },
    link: { href: 'https://brickbybrickops.com', label: 'brickbybrickops.com' },
  },
  {
    slug: 'operations-agent',
    title: 'Operations review agent',
    icon: 'ShieldCheck',
    kind: 'AI agent · Covered Care',
    blurb:
      'An AI agent that does the first pass of every merchant review at my job. It gathers the evidence, links each finding to its source and leaves the decision with the analyst.',
    detail: [
      {
        k: 'The problem',
        v: 'Every merchant needs an operational review before approval. Done by hand, that meant a stack of browser tabs per merchant and results that varied by reviewer.',
      },
      {
        k: 'What I built',
        v: 'An agent that runs the full check: Google, Yelp and Trustpilot reviews, CFPB complaints, a capture of every page of the merchant’s website, the requested financing amount against actual and average procedure costs, and domain registration and age. It then drafts the review write-up.',
      },
      {
        k: 'How it is used',
        v: 'Each review now starts with the evidence already gathered. Every finding carries its source link, anything the agent cannot verify is flagged, and the analyst makes the final call.',
      },
    ],
    tags: ['JavaScript', 'Supabase', 'Google Places API', 'Web scraping'],
    image: {
      src: '/images/ops-review-agent.webp',
      alt: 'Review report for a fictional dental practice, with a suggested outcome, confidence level, section navigation, and a summary of website, review, pricing and registration checks.',
      caption: 'Shown with a fictional sample merchant.',
    },
  },
]

// ── More projects (each with a screenshot) ───────────────────────────────────
// Employer tools and private dashboards are shown with sample data only: no
// real merchants, people, figures, or internal links.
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
    slug: 'onboarding-command-center',
    title: 'Onboarding command center',
    kind: 'Reporting system · Covered Care',
    summary:
      'The onboarding team’s daily operating view. KPIs, funnels and time to activate in one place, with every figure traceable to the merchants behind it.',
    built:
      'A reporting system on onboarding exports and Microsoft SQL Server data in Azure, with data-health checks that reconcile every figure. Around it: a work hub, activation tracking, the SOP library, and an agent that answers process questions from team documentation.',
    tags: ['JavaScript', 'SQL Server', 'Azure', 'KPI reporting'],
    image: {
      src: '/images/onboarding-reporting.webp',
      alt: 'Onboarding reporting overview with KPI tiles for applications, pipeline, active merchants, locations, time to activate, holds, and losses, above a status mix chart.',
      caption: 'Shown with fictional sample data. Branding removed.',
    },
  },
  {
    slug: 'managr',
    title: 'Managr',
    kind: 'Web app · Sober living operations',
    summary:
      'One dashboard for a treatment facility running several sober living homes: residents, chores, medications, drug tests, incidents, messaging, calendars and reminders.',
    built:
      'Separate views for the owner and each house manager, designed from years of working inside these homes, around how the facility actually runs.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    image: {
      src: '/images/managr.webp',
      alt: 'Managr dashboard with occupancy across four homes, flagged residents, overdue drug tests, and nightly report status.',
      caption: 'Shown with demo data.',
    },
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
    name: 'Operations review agent',
    icon: 'ShieldCheck',
    does: 'Does the first pass of each merchant review at Covered Care: reviews, website, phone numbers and addresses, checked for fraud indicators, with a source on every finding.',
    href: '/projects#operations-agent',
  },
  {
    name: 'Operations Q&A agent',
    icon: 'MessagesSquare',
    does: 'Answers team process questions from the SOP library, inside the reporting dashboard.',
  },
  {
    name: 'AI phone receptionist',
    icon: 'PhoneCall',
    does: 'Answers calls, takes details, books consults and hands distressed callers to a person.',
    href: 'https://askaireceptionist.com',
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
    name: 'Document follow-up automation',
    icon: 'ClipboardCheck',
    does: 'Follows up automatically on missing onboarding documents at Covered Care, so a stalled application keeps moving toward activation.',
  },
  {
    name: 'CRM outreach workflows',
    icon: 'Link2',
    does: 'Email, SMS and call workflows built inside the CRM at HelloHero to keep families engaged from referral to the start of services.',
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
    title: 'Onboarding Operations Supervisor',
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
