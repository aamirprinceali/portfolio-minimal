// ─────────────────────────────────────────────────────────────────────────────
// Copy for the "More about me" page (/about).
// Every fact here comes from Resume v9 or from text already on the homepage.
// Rules: nothing invented, no new numbers, no em dashes, first person.
// ─────────────────────────────────────────────────────────────────────────────

export const aboutIntro = {
  title: 'More about me',
  standfirst:
    'The résumé is the short version. This is the longer one: what each job involved, how I use AI at work, the skills and systems behind it, and what I am like to manage and to work beside.',
  // Used for the browser tab and search results
  metaTitle: 'More about Aamir Ali | AI work, experience and skills',
  metaDescription:
    'How Aamir Ali uses AI at work, and his experience in detail: merchant onboarding at Covered Care, team leadership at HelloHero, enrollment at Hazel Health, admissions at Lighthouse Recovery, plus skills and systems.',
}

// The contents list at the top of the page, in reading order
export const aboutContents = [
  { id: 'summary', label: 'In short' },
  { id: 'ai', label: 'AI work' },
  { id: 'roles', label: 'Experience in depth' },
  { id: 'industries', label: 'Industries' },
  { id: 'skills', label: 'Skills' },
  { id: 'systems', label: 'Systems' },
  { id: 'leading', label: 'Working with me' },
]

// ── In short ─────────────────────────────────────────────────────────────────
export const summary = [
  'I run the part of a company where a new customer becomes an active one. That is onboarding: applications, documents, compliance checks, follow-up, and a clean handoff to the teams who take it from there. I have done this work on the phones, as the manager of the team, and as the person who builds the dashboards and tools the team uses.',
  'My career has moved in one direction. I started by taking admissions calls from people looking for treatment. I was promoted at Hazel Health, built and led a team at HelloHero, and now own merchant onboarding at Covered Care, where I lead two analysts.',
  'I also build. When a process is slow I map it, fix the steps, write the procedure down, and then make the report or the tool that keeps it fixed.',
]

// ── Experience in depth ──────────────────────────────────────────────────────
export interface RoleStory {
  company: string
  title: string
  dates: string
  industry: string
  note?: string
  paragraphs: string[]
  // One line on what the job left me with
  carried: string
}

export const roleStories: RoleStory[] = [
  {
    company: 'Covered Care',
    title: 'Onboarding & Operations Analyst',
    dates: 'May 2026 to present',
    industry: 'Healthcare fintech',
    paragraphs: [
      'I own merchant onboarding from the first application review through activation, for merchants who apply directly and for those who come through aggregator partners. In a typical month that is 60+ merchants and 100+ locations, with a 92% conversion rate.',
      'Onboarding used to take 8 days. I reworked the workflow and it now takes 1. Applications also used to stall when documents were missing, so I set up automated follow-ups. The share of stalled applications that reach activation went from 16% to 62%.',
      'I lead two onboarding analysts. I assign the workload, train them and review the quality of their work, and I wrote the SOPs and training resources so the procedure is on paper and accountability is clear.',
      'The role touches most of the company. I work with aggregators to collect ACH forms, contracts and merchant applications, and with Finance, Compliance, Sales, Product and Development to meet compliance requirements and improve our processes and the internal CRM.',
      'I built two things the team now runs on: KPI reporting and task dashboards on Azure and internal data, and an AI agent that does the first pass of each operational review. That review went from 30-40 minutes to 10.',
    ],
    carried: 'Owning a number end to end, and building the tools to move it.',
  },
  {
    company: 'HelloHero',
    title: 'Enrollment Operations Manager',
    dates: 'Sep 2025 to May 2026',
    industry: 'Health tech',
    paragraphs: [
      'I led enrollment operations for a high-volume program, from the first referral to the start of services. My job was to keep client services and care coordination working as one process so the program ran consistently.',
      'I built the operations and care coordination team and led it. That meant writing the SOPs, setting the KPI framework, agreeing service levels and defining escalation protocols, so people knew what good looked like and what to do when something went wrong.',
      'To improve engagement and reduce drop-off I built email, SMS and call workflows inside the CRM. I used AI tools to help design them and reviewed the outputs before anything went into use.',
      'I also managed the relationships with external program partners: resolving service bottlenecks, coordinating our internal teams, and making sure follow-through happened on time.',
    ],
    carried: 'Building a team and its operating rules from the ground up.',
  },
  {
    company: 'Hazel Health',
    title: 'Enrollment Advisor',
    dates: 'Mar 2024 to Sep 2025',
    industry: 'Health tech',
    note: 'Promoted from Enrollment Coordinator',
    paragraphs: [
      'I turned inbound leads and referrals into confirmed appointments, and ranked among the top performers in both call volume and conversion.',
      'Clients were working through a multi-step onboarding process, and my part was to make it clear. I earned a 99% quality audit score for accurate information, empathetic communication and clear guidance.',
      'I managed the CRM records and follow-up schedules behind all of it, so the pipeline stayed organized from first contact to booked appointment. I was promoted from Enrollment Coordinator to Advisor on performance, and took on more responsibility for client relationships, case coordination and follow-through.',
    ],
    carried: 'Volume and quality at the same time, measured by audit.',
  },
  {
    company: 'Lighthouse Recovery',
    title: 'Admissions Coordinator',
    dates: 'Apr 2023 to Mar 2024',
    industry: 'Behavioral health',
    paragraphs: [
      'I took a high volume of admissions inquiries and ran a structured needs assessment on each one, then connected the person with the program that fit.',
      'Most of those conversations were with clients and families making a sensitive decision. I explained the options, answered their concerns, and made sure they understood the requirements and what happened next.',
      'Behind each admission I coordinated with the clinical, housing and insurance teams, and managed the pipeline from inquiry to admission with complete CRM documentation, timely follow-up and clear handoffs.',
    ],
    carried: 'My standard for follow-up. Here a missed call back had real consequences for a family.',
  },
]

// ── AI work ──────────────────────────────────────────────────────────────────
export const aiWork = {
  paragraphs: [
    'I use AI to get real operational work done faster, with a person checking the result. I have built tools with it at my job and on my own time.',
    'At Covered Care I built the agent that does the first pass of a merchant’s operational review. It checks reviews, website functionality, phone numbers and addresses for fraud indicators, then drafts the write-up. Every finding carries its evidence and source link, anything it cannot verify is flagged, and the analyst makes the final call. Review time went from 30-40 minutes to 10.',
    'At HelloHero I used AI tools to help design CRM outreach workflows, and reviewed the outputs before they were used.',
    'Outside work I have built an AI phone receptionist for small businesses, a website grader, a blog content agent, and a hub that tracks my projects and the AI agents working on them. They are on the projects page with screenshots.',
  ],
  // How the tools above are built to behave, as three short rules
  rules: [
    { head: 'AI does the first pass', body: 'It gathers, checks and drafts. That is where the time goes.' },
    { head: 'Evidence on every finding', body: 'Each result links to its source, and what cannot be verified is flagged.' },
    { head: 'A person makes the call', body: 'Outputs are reviewed before use. The analyst decides.' },
  ],
}

// ── Industries ───────────────────────────────────────────────────────────────
export const industries = [
  {
    name: 'Healthcare fintech',
    icon: 'Landmark',
    where: 'Covered Care',
    body: 'Merchant and aggregator onboarding, ACH forms and contracts, compliance requirements, and fraud review before approval.',
  },
  {
    name: 'Health tech',
    icon: 'HeartPulse',
    where: 'HelloHero · Hazel Health',
    body: 'High-volume enrollment from referral to service, care coordination, program partners, and quality audits.',
  },
  {
    name: 'Behavioral health',
    icon: 'HandHeart',
    where: 'Lighthouse Recovery · sober living',
    body: 'Admissions, needs assessments, and guiding families through sensitive decisions alongside clinical, housing and insurance teams.',
  },
  {
    name: 'Small business',
    icon: 'Store',
    where: 'Brick by Brick Ops',
    body: 'My consulting practice. I set up lead follow-up, scheduling, reporting and AI tools for small businesses.',
  },
]

export const industriesNote =
  'The setting changed each time and the work underneath stayed the same. Someone applies or asks for help, and a team has to get them from interested to active without dropping anything along the way.'

// ── Skills, explained ────────────────────────────────────────────────────────
// All 17 core skills from the résumé, in five groups. `skills` uses the exact
// résumé names so a check can compare them against content.ts.
export const skillStories = [
  {
    head: 'Customers and clients',
    kind: 'People skill',
    body: 'I have spent my whole career on the customer’s side of the process, first with families in admissions and now with merchants and aggregator partners. I explain multi-step requirements clearly, I follow up on time, and I stay steady when a conversation is difficult. The 99% quality audit score at Hazel Health measured exactly that.',
    skills: [
      'Customer Service & Experience',
      'Client Onboarding & Lifecycle Management',
      'Merchant & Aggregator Onboarding',
      'Problem Solving & Conflict Resolution',
    ],
  },
  {
    head: 'Leading a team',
    kind: 'People skill',
    body: 'I lead two analysts at Covered Care and built and led an operations and care coordination team at HelloHero. I allocate the work, train people and review quality. Most of what I do also crosses departments, so I am used to working through a problem with Finance, Compliance, Sales, Product and Development while the queue keeps moving.',
    skills: [
      'Team Leadership & Performance Management',
      'Cross-Functional Collaboration',
      'Scheduling & Workflow Coordination',
      'Time & Priority Management',
      'Adaptability in Fast-Paced Environments',
    ],
  },
  {
    head: 'Process and quality',
    kind: 'Technical skill',
    body: 'I write the process down. SOPs, training resources, service levels and escalation protocols are how a team stays consistent when volume grows or someone new joins. Reworking the onboarding workflow at Covered Care took turnaround from 8 days to 1, inside the compliance requirements the business has to meet.',
    skills: ['Operations Process Design & SOPs', 'Workflow & Systems Optimization', 'Quality Assurance & Compliance'],
  },
  {
    head: 'Data and reporting',
    kind: 'Technical skill',
    body: 'I build the reporting I manage by. At Covered Care that is KPI reporting and task dashboards on Azure and internal data, used to track performance and set priorities. In every role I have kept the CRM complete, because a pipeline you cannot trust cannot be managed.',
    skills: ['KPI Reporting & Performance Analysis', 'Data-Driven Decision Making', 'CRM & Pipeline Management'],
  },
  {
    head: 'AI and automation',
    kind: 'Technical skill',
    body: 'I automate what repeats and build tools for what is slow. Automated follow-ups lifted stalled applications reaching activation from 16% to 62%. The review agent I built cut a 30-40 minute task to 10. I build these with AI coding tools and check what they produce.',
    skills: ['AI Tools & Workflow Automation', 'AI-Assisted Tool Development'],
  },
]

// ── Systems ──────────────────────────────────────────────────────────────────
// What each tool group from the résumé is used for. Keys match the group
// labels in content.ts (skillGroups).
export const systemUse: Record<string, string> = {
  'CRM & Support': 'Where the pipeline lives: client and merchant records, follow-up schedules and support requests.',
  'Data & Cloud': 'KPI reporting and dashboards, site analytics, and the database behind the apps I build.',
  'AI & Automation': 'Building agents and tools, research and drafting, and automated email, SMS and call workflows.',
  'Development & Web': 'Version control, hosting and domains for the tools and sites I build.',
  'Operations & Collaboration': 'Task tracking, process mapping, documentation, scheduling and daily team communication.',
  'Productivity & Documents': 'Reporting, presentations, shared files and document handling.',
  'Phone, EHR & Design': 'Call and text platforms for high-volume outreach, an EHR, and tools for decks and visuals.',
}

// ── Leading and working with me ──────────────────────────────────────────────
export const working = [
  {
    head: 'If you report to me',
    points: [
      {
        lead: 'You will know what is expected.',
        body: 'I write the procedure, the KPIs and the escalation path first, then hold people to them.',
      },
      {
        lead: 'You will be trained and reviewed.',
        body: 'At Covered Care I run training and quality reviews for two analysts and balance the workload between them.',
      },
      {
        lead: 'I have done the job I am asking you to do.',
        body: 'I started on the phones, ranked among the top performers, and was promoted from there.',
      },
    ],
  },
  {
    head: 'If I report to you',
    points: [
      {
        lead: 'I own the outcome.',
        body: 'Give me a number like turnaround or conversion and I will find what is slowing it down and fix the process.',
      },
      {
        lead: 'You get numbers you can check.',
        body: 'The reporting I build traces each figure back to its source.',
      },
      {
        lead: 'I work across departments every day.',
        body: 'My current role depends on Finance, Compliance, Sales, Product and Development, and on outside partners.',
      },
      {
        lead: 'I am steady in hard conversations.',
        body: 'I learned that guiding clients and families through admissions decisions.',
      },
    ],
  },
]

// ── Closing ──────────────────────────────────────────────────────────────────
export const closing = {
  title: 'Where I fit',
  body: 'I fit best where a company needs someone to get customers up and running and keep them looked after. That can be onboarding, implementation, customer operations, AI automation, or leading the team that does that work. I am comfortable in front of clients and just as comfortable behind the scenes fixing the process, and I like a hard problem. I have managed people and I am ready to do it again. I am based in Plano, Texas and open to remote.',
}
