/*
 * Portfolio content. Edit this file to add or change projects, experience and skills;
 * index.html and projects.html render everything from here.
 */

const DEVICON = (name, variant = 'original') =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${name}/${name}-${variant}.svg`;

/* Filter categories used on projects.html */
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'backend', label: 'Backend & Integration' },
  { id: 'personal', label: 'Personal' },
];

/*
 * Project fields:
 *  thumb         image path, or null to render a styled placeholder from `mock`
 *  confidential  internal system: no link, shows a lock badge
 *  featured      shown on the home page (keep it to 6)
 *  architecture  simple left-to-right flow shown in the detail modal
 */
const PROJECTS = [
  {
    id: 'digital-promotion',
    title: 'Digital Promotion Platforms',
    year: '2020 – 2026',
    role: 'Developer',
    client: '10+ brands · PT Missi Idea Selaras',
    categories: ['web', 'mobile', 'backend'],
    featured: true,
    thumb: null,
    mock: { icon: 'megaphone', label: '10+ brand campaigns' },
    metric: '100K msgs/day',
    summary:
      'Promotional products for 10+ brands: WhatsApp bots, campaign apps, live chat and digital-reward payouts.',
    description:
      'Dozens of promotional products for 10+ brands over 6 years: WhatsApp bots handling up to 100K messages a day, web and mobile campaign apps, in-app live chat, and digital-reward payouts through Midtrans Iris and MobilePulsa.',
    highlights: [
      'WhatsApp bot processing up to 100K messages per day',
      'Web and mobile campaign apps with in-app live chat for customer service',
      'Digital rewards and mobile-credit payouts via Midtrans Iris & MobilePulsa across 5+ incentive programs',
      'RESTful APIs powering 10+ web and mobile apps',
    ],
    architecture: ['WhatsApp · Web · Mobile', 'NestJS API', 'Redis queue', 'PostgreSQL · MongoDB', 'Iris · MobilePulsa'],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Socket.IO', 'WhatsApp API', 'Midtrans Iris', 'MobilePulsa'],
    links: [],
  },
  {
    id: 'simpel-tkr',
    title: 'SIMPEL TKR',
    year: '2022',
    role: 'Backend Developer',
    client: 'Perumdam Tirta Kerta Raharja · via PT Harmoni Digital Indonesia',
    categories: ['mobile', 'backend'],
    featured: true,
    thumb: 'assets/projects/simpeltkr.webp',
    metric: '100K+ downloads',
    summary:
      'One-stop mobile service app for water-utility customers: billing, usage charts, self meter reading and complaints.',
    description:
      'SIMPEL TKR is the customer service app of Perumdam Tirta Kerta Raharja. Customers check bills and payments, track water usage, read their own meter and file complaints; prospective customers register for a new connection and follow its status.',
    highlights: [
      'Billing, payment and water-usage information (tables & charts)',
      'Self meter reading and customer complaints',
      'New-connection registration with status tracking',
      'Push notifications and news for customers',
    ],
    architecture: ['Mobile App', 'NestJS API', 'PostgreSQL', 'Redis', 'Push notifications'],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Firebase Notifications'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=id.redboxdigital.pdamtkr', icon: 'play' },
    ],
  },
  {
    id: 'siganteng',
    title: 'SIGANTENG',
    year: '2023',
    role: 'Backend Developer',
    client: 'Perumda Tirta Benteng · via PT Harmoni Digital Indonesia',
    categories: ['mobile', 'backend'],
    featured: true,
    thumb: 'assets/projects/siganteng.webp',
    metric: '50K+ downloads',
    summary:
      'Customer information system for Tirta Benteng with real-time complaint chat, bill reminders and self meter reading.',
    description:
      'SIGANTENG (Sistem Informasi Pelanggan Tirta Benteng) is an integrated mobile public-service app for customers and prospective customers of Perumda Tirta Benteng, Tangerang City.',
    highlights: [
      'Real-time complaint chat with Socket.IO',
      'Bill due-date and meter-reading reminders via Firebase & WhatsApp',
      'Self meter reading, billing info and water-usage charts',
      'New-connection registration and multiple subscriber numbers per account',
    ],
    architecture: ['Flutter App', 'NestJS API', 'Socket.IO', 'PostgreSQL · MongoDB · Redis', 'Firebase · WhatsApp'],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Socket.IO', 'Firebase Notifications', 'WhatsApp API'],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=id.tirtabenteng.siganteng', icon: 'play' },
    ],
  },
  {
    id: 'simpeg',
    title: 'SIMPEG',
    year: '2026',
    role: 'Full-Stack Developer (API, web & mobile)',
    client: 'Perumda Tirta Benteng · via PT Harmoni Digital Indonesia',
    categories: ['web', 'mobile', 'backend'],
    featured: true,
    confidential: true,
    thumb: 'assets/projects/simpeg.webp',
    metric: 'HR · Attendance · Payroll',
    summary:
      'Internal HR system covering employee records, attendance and payroll, with one API serving web and mobile apps.',
    description:
      'SIMPEG (Sistem Informasi Kepegawaian) is the internal HR platform of Perumda Tirta Benteng. I built it end to end: the REST API, the web dashboard and the mobile app. It is an internal system holding confidential employee data, so only the login screen is shown here.',
    highlights: [
      'Employee records and HR administration',
      'Attendance tracking from the mobile app',
      'Payroll processing',
      'One REST API shared by the web dashboard and the mobile app',
    ],
    architecture: ['Web App · Mobile App', 'REST API (NestJS)', 'PostgreSQL', 'Redis cache'],
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'Redis', 'Web App', 'Mobile App'],
    links: [],
  },
  {
    id: 'voip',
    title: 'Contact Center VoIP Platform',
    year: '2026',
    role: 'Full-Stack Developer',
    client: 'PT Flovy Kreasi Nusantara · via PT Harmoni Digital Indonesia',
    categories: ['web', 'backend'],
    featured: true,
    confidential: true,
    thumb: 'assets/projects/voip.webp',
    metric: 'FreePBX · Asterisk',
    summary:
      'Call-center platform on FreePBX/Asterisk with a custom admin panel and a Node.js service running jobs on BullMQ.',
    description:
      'A VoIP contact-center platform for customer service: a custom admin and agent panel on top of FreePBX/Asterisk, backed by a Node.js service that runs background jobs through BullMQ and Redis. Internal system, so only the login screen is shown.',
    highlights: [
      'Custom contact-center dashboard for admins and agents',
      'Call handling on FreePBX / Asterisk',
      'Node.js backend service with BullMQ & Redis background jobs',
    ],
    architecture: ['Admin · Agent Panel', 'Node.js service', 'BullMQ · Redis', 'FreePBX / Asterisk'],
    stack: ['Node.js', 'TypeScript', 'FreePBX', 'Asterisk', 'BullMQ', 'Redis'],
    links: [],
  },
  {
    id: 'lifeschool',
    title: 'LifeSchool',
    year: '2026',
    role: 'Solo Full-Stack Developer · Owner',
    client: 'My own tutoring center',
    categories: ['web', 'personal'],
    featured: true,
    thumb: 'assets/projects/lifeschool-thumb.webp',
    metric: 'Gamified learning',
    summary:
      'Tutoring-center management app: materials, quizzes, attendance, rankings, and a game-like student experience.',
    description:
      'LifeSchool is the management app for my own tutoring center. Teachers manage materials, quizzes, attendance and students, and track rankings and performance. Students get a game-like interface with avatars, levels and leaderboards.',
    highlights: [
      'Learning materials and quiz management',
      'Attendance and student management',
      'Leaderboards and student performance tracking',
      'Gamified student UI: avatars, levels and podium rankings',
    ],
    architecture: ['Next.js (teacher & student)', 'Firebase', 'Firestore'],
    stack: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Firestore'],
    links: [{ label: 'Live App', url: 'https://lifeschool.web.id/', icon: 'external' }],
  },
  {
    id: 'simaspro',
    title: 'SIMASPRO',
    year: '2025',
    role: 'Full-Stack Developer',
    client: 'Perumda Tirta Benteng · via PT Harmoni Digital Indonesia',
    categories: ['web', 'backend'],
    thumb: 'assets/projects/simaspro.webp',
    metric: 'Public relations',
    summary:
      'Public-relations and protocol information system for Perumda Tirta Benteng.',
    description:
      'SIMASPRO (Sistem Informasi Humas dan Protokoler) supports the public-relations and protocol team of Perumda Tirta Benteng: managing, storing and distributing information efficiently and accountably.',
    highlights: [
      'Manage and archive public-relations and protocol activities',
      'Background jobs and email notifications with BullMQ',
      'Redis caching for fast dashboards',
    ],
    architecture: ['Next.js', 'NestJS API', 'PostgreSQL', 'Redis (cache · BullMQ)'],
    stack: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ'],
    links: [{ label: 'Visit Site', url: 'https://simaspro.tirtabenteng.co.id/', icon: 'external' }],
  },
  {
    id: 'eproc',
    title: 'e-Procurement & e-Catalog',
    year: '2025',
    role: 'Full-Stack Developer',
    client: 'Perumda Tirta Benteng · via PT Harmoni Digital Indonesia',
    categories: ['web', 'backend'],
    thumb: 'assets/projects/eproc.webp',
    metric: '263 vendors',
    summary:
      'B2B e-procurement platform with vendor onboarding, tenders and an electronic catalog.',
    description:
      'An automated B2B e-commerce platform that modernizes procurement at Perumda Tirta Benteng: vendors register and onboard, follow tenders, and list goods and services in an electronic catalog.',
    highlights: [
      'Vendor registration and onboarding (263 vendors)',
      'Tender and RFI publication, plus the general procurement plan (RUP)',
      'Electronic catalog of goods and services (111 items)',
      'News and procurement events',
    ],
    architecture: ['Next.js', 'NestJS API', 'PostgreSQL', 'Redis (cache · BullMQ)'],
    stack: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'BullMQ'],
    links: [{ label: 'Visit Site', url: 'https://eproc.tirtabenteng.co.id/', icon: 'external' }],
  },
  {
    id: 'posjoy',
    title: 'POSJOY',
    year: '2021 – 2022',
    role: 'Backend Developer (Freelance)',
    client: 'Posjoy',
    categories: ['backend'],
    thumb: null,
    mock: { icon: 'shield', label: 'Multi-tenant SSO' },
    metric: 'Multi-tenant SSO',
    summary:
      'Multi-tenant admin APIs with Keycloak SSO, RBAC and audit logging.',
    description:
      'Backend for POSJOY, a platform that manages single sign-on for the applications registered under each tenant. Built with NestJS, TypeScript and Keycloak (OAuth2), and documented with Swagger.',
    highlights: [
      'Multi-tenant admin APIs documented with Swagger',
      'Tenant registration, session management and RBAC with JWT guards',
      'Scalable MongoDB schemas for tenants, users and logs',
      'Activity logging to support audits and compliance',
    ],
    architecture: ['Tenant apps', 'NestJS API', 'Keycloak (OAuth2)', 'MongoDB'],
    stack: ['NestJS', 'TypeScript', 'Keycloak', 'OAuth2', 'JWT', 'MongoDB', 'Swagger'],
    links: [],
  },
];

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer (Freelance)',
    company: 'PT Harmoni Digital Indonesia',
    location: 'Jakarta Pusat, Indonesia',
    period: 'Jan 2023 – Present',
    points: [
      'Develop end-to-end features for internal systems, including SIMPEG (HR, attendance and payroll).',
      'Built a FreePBX/Asterisk VoIP platform with a custom admin panel and a Node.js service using BullMQ and Redis.',
      'Built NestJS and TypeScript RESTful APIs handling 500K+ requests per month across multiple services.',
      'Cut average API response time by up to 40% by optimizing PostgreSQL, MongoDB and Redis schemas with indexing and caching.',
      'Implemented JWT and Google OAuth2 login across 5+ integrated systems.',
      'Integrated WhatsApp API, Midtrans Iris, Firebase Notifications and Gmail API; Redis-queue notifications raised async throughput by 60%.',
    ],
  },
  {
    role: 'Developer',
    company: 'PT Missi Idea Selaras',
    location: 'Jakarta Pusat, Indonesia',
    period: 'Jan 2020 – Jun 2026',
    points: [
      'Built promotional products: a WhatsApp bot processing up to 100K messages daily, an in-app chat, and a promotional mobile app that boosted user engagement.',
      'Integrated Midtrans Iris and MobilePulsa payment gateways for digital rewards and mobile credit across 5+ incentive programs.',
      'Built and maintained RESTful APIs powering 10+ web and mobile apps.',
      'Supervised developers and streamlined workflows, doubling annual project delivery from ~5 to 10+ while cutting vendor reliance and costs.',
    ],
  },
  {
    role: 'Backend Developer (Freelance)',
    company: 'Posjoy',
    location: 'Jakarta Pusat, Indonesia',
    period: 'Jun 2021 – Apr 2022',
    points: [
      'Designed multi-tenant admin APIs with NestJS, TypeScript and Keycloak (OAuth2), documented with Swagger.',
      'Built tenant registration, session management and RBAC endpoints with secure middleware and JWT guards.',
      'Structured scalable MongoDB schemas for tenants, users and logs, with activity logging for audits and compliance.',
    ],
  },
  {
    role: 'Diploma in Information Technology',
    company: 'Politeknik Negeri Malang',
    location: 'Malang, Indonesia',
    period: '2017 – 2019',
    education: true,
    points: ['Focus: programming, database management, networking and software engineering.'],
  },
];

/* icon: devicon URL, or a key of ICONS in main.js (prefixed with "i:") */
const SKILLS = [
  {
    group: 'Languages',
    items: [
      { name: 'TypeScript', icon: DEVICON('typescript') },
      { name: 'JavaScript', icon: DEVICON('javascript') },
      { name: 'PHP', icon: DEVICON('php') },
      { name: 'Python', icon: DEVICON('python') },
    ],
  },
  {
    group: 'Frameworks & Libraries',
    items: [
      { name: 'NestJS', icon: DEVICON('nestjs') },
      { name: 'Express.js', icon: DEVICON('express') },
      { name: 'React.js', icon: DEVICON('react') },
      { name: 'Next.js', icon: DEVICON('nextjs') },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: DEVICON('postgresql') },
      { name: 'MySQL', icon: DEVICON('mysql') },
      { name: 'MongoDB', icon: DEVICON('mongodb') },
      { name: 'Oracle SQL', icon: DEVICON('oracle') },
      { name: 'Redis', icon: DEVICON('redis') },
    ],
  },
  {
    group: 'API & Backend',
    items: [
      { name: 'RESTful API', icon: 'i:server' },
      { name: 'JWT', icon: 'i:key' },
      { name: 'OAuth2', icon: 'i:shield' },
      { name: 'Webhooks', icon: 'i:plug' },
    ],
  },
  {
    group: 'Tools & AI',
    items: [
      { name: 'Docker', icon: DEVICON('docker') },
      { name: 'Git', icon: DEVICON('git') },
      { name: 'Linux', icon: DEVICON('linux') },
      { name: 'Firebase', icon: DEVICON('firebase') },
      { name: 'AI-Assisted Dev', icon: 'i:sparkles' },
    ],
  },
];
