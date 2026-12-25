// ─────────────────────────────────────────────────────────────────────────────
// Copy for the "More about me" page (/about).
// Every fact here comes from Resume v9 or from text already on the homepage.
// Rules: nothing invented, no em dashes, first person. Numbers appear only
// inside the role stories (roleStories), never in a summary.
// ─────────────────────────────────────────────────────────────────────────────

export const aboutIntro = {
  title: 'About',
  standfirst:
    'The longer account: where I started, what each role involved, how I work with AI, and the skills and tools behind it.',
  // Used for the browser tab and search results
  metaTitle: 'About Aamir Ali | Experience, AI work and skills',
  metaDescription:
    'Aamir Ali in depth: merchant onboarding at Covered Care, team leadership at HelloHero, enrollment at Hazel Health, admissions at Lighthouse Recovery, how he works with AI, and his skills and tools.',
}

// ── Where I started ──────────────────────────────────────────────────────────
// The story behind the homepage summary. No statistics here: those sit inside
// each role below.
export const story = [
  'My first job in this field was answering the phone at a recovery center. The people calling were families having one of the hardest days of their lives, and a missed follow-up had real consequences for them.',
  'I have carried that into every job since. Behind every application, ticket and follow-up there is a person waiting on an answer, and I work like it.',
  'My career has moved in one direction. I started by taking admissions calls from people looking for treatment. I was promoted at Hazel Health, built and led a team at HelloHero, and now own merchant onboarding at Covered Care, where I lead the onboarding analysts.',
  'I also build the tools my teams work in. That has grown into reporting systems, AI agents and live products of my own, all of which are on the projects page.',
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
    title: 'Onboarding Operations Supervisor',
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
    'At Covered Care I built the agent that does the first pass of a merchant’s operational review. It checks reviews, website functionality, phone numbers and addresses for fraud indicators, then drafts the write-up. Every finding carries its evidence and source link, anything it cannot verify is flagged, and the analyst makes the final call.',
    'At HelloHero I used AI tools to help design CRM outreach workflows, and reviewed the outputs before they were used.',
    'Outside work I have built an AI phone receptionist for small businesses, the voice engine behind it, a website grader and a blog content agent. They are on the projects page with screenshots.',
  ],
  // How the tools above are built to behave, as three short rules
  rules: [
    { head: 'AI does the first pass', body: 'It gathers, checks and drafts. That is where the time goes.' },
    { head: 'Evidence on every finding', body: 'Each result links to its source, and what cannot be verified is flagged.' },
    { head: 'A person makes the call', body: 'Outputs are reviewed before use. The analyst decides.' },
  ],
}

// ── The line that closes the experience section ─────────────────────────────
export const industriesNote =
  'The setting changed each time and the work underneath stayed the same. Someone applies or asks for help, and a team has to get them from interested to active without dropping anything along the way.'

// ── Skills, explained ────────────────────────────────────────────────────────
// The core skills from the résumé, in five groups. `skills` uses the exact
// résumé names so a check can compare them against content.ts.
export const skillStories = [
  {
    head: 'Customers and clients',
    kind: 'People skill',
    body: 'I have spent my whole career on the customer’s side of the process, first with families in admissions and now with merchants and aggregator partners. I explain multi-step requirements clearly, I follow up on time, and I stay steady when a conversation is difficult. The quality audits at Hazel Health measured exactly that.',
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
    body: 'I write the process down. SOPs, training resources, service levels and escalation protocols are how a team stays consistent when volume grows or someone new joins. At Covered Care I reworked the onboarding workflow to shorten turnaround, inside the compliance requirements the business has to meet.',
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
    body: 'I automate what repeats and build tools for what is slow. Automated follow-ups keep stalled applications moving toward activation, and the review agent I built does the first pass of each operational review. I build these with AI coding tools and check what they produce.',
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
