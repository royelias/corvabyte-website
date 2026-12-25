// All copy, clients and figures are placeholders until the real Corvabyte content is confirmed.

export const navLinks = [
  { href: '#products', label: 'Products' },
  { href: '#process', label: 'Process' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
];

export const metrics = [
  { value: 64, suffix: '+', label: 'Products shipped' },
  { value: 99.98, decimals: 2, suffix: '%', label: 'Uptime across client APIs' },
  { value: 42, suffix: 'ms', label: 'Median API response' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'Average client rating' },
];

export const clients = ['NPM', 'NODEJS', 'RUST', 'MONGODB', 'REACT', 'SQL SERVER', 'C#', 'PYTHON', 'JAVA', 'GO', 'PHP', 'SWIFT', 'KOTLIN', 'AI', 'DART', 'SCALA', 'PRIVATE AI'];

// Corvabyte's own products. `featured` ones get a wide card with a preview.
// An action has either an `href` (opens the product) or a `form` (opens the contact form about that product).
export const products = [
  {
    id: 'frontstore',
    featured: true,
    name: 'FrontStore',
    kind: 'Online store',
    badge: '$200 / year',
    title: 'Your own online store, ready to sell.',
    text: 'Selling through chats means lost orders and the same questions all day. FrontStore gives your business its own shop: customers browse, choose and order from their phone, and you manage everything from yours.',
    audience: 'For shops, home businesses and brands',
    features: [
      ['Your brand', 'Your logo, colors, store link and QR code, or your own domain.'],
      ['Arabic and English', 'Customers switch language in one tap, with prices in dollars and lira.'],
      ['Orders under control', 'Cash on delivery, delivery areas and fees, and Telegram or email alerts.'],
      ['Room to grow', 'Discounts, coupon codes, stock tracking and sales reports are included.'],
    ],
    note: 'One yearly price. No setup fee.',
    action: { label: 'Open your store', href: 'https://corvabyte.com/frontstore/' },
  },
  {
    id: 'qrmenu',
    featured: true,
    name: 'QR Menu',
    kind: 'Digital menu',
    badge: 'Free for life',
    title: 'A menu your guests open with one scan.',
    text: 'No reprinting when a price changes and no app for guests to install. Update a dish, a photo or a price once, and every guest who scans your code sees the new menu.',
    audience: 'For restaurants, cafés and bakeries',
    features: [
      ['A menu worth browsing', 'Photos, categories, sizes, search, tags and allergens.'],
      ['Every guest’s language', 'Automatic translation that you approve, with full Arabic support.'],
      ['Always up to date', 'Mark a dish as sold out or change a price in moments.'],
      ['All your branches', 'Share one menu, then adjust prices and availability per branch.'],
    ],
    note: 'We set up your account, and the menu stays free.',
    action: {
      label: 'Get your free menu',
      form: {
        title: 'Get your free QR menu.',
        intro: 'Leave your email or mobile number and tell us about your restaurant. We’ll set up your account.',
        placeholder: 'Restaurant name, city and number of branches...',
      },
    },
  },
  {
    id: 'inspectron',
    name: 'Inspectron',
    kind: 'Field inspections',
    badge: 'For business',
    title: 'Know the visit really happened.',
    text: 'Inspectron helps cleaning and field-service companies plan site visits, guide their foremen and see the results. Each visit is backed by evidence instead of a paper checklist.',
    features: [
      'Location checks with QR or NFC scans on site',
      'Your own checklists, with photos and findings',
      'Works offline and syncs when the signal returns',
      'Supervisor review, follow-up actions and PDF reports',
    ],
    action: {
      label: 'Request a demo',
      form: {
        title: 'See Inspectron in action.',
        intro: 'Leave your email or mobile number and a few words about your team. We’ll arrange a demo.',
        placeholder: 'Your company, number of sites and field staff...',
      },
    },
  },
  {
    id: 'corvacalendar',
    name: 'CorvaCalendar',
    kind: 'Family calendar',
    badge: 'Coming soon',
    soon: true,
    title: 'One calendar for the whole home.',
    text: 'School runs, doctor visits and family dinners in one shared place. Everyone sees what is planned, and adds to it, without another group chat.',
    features: [
      'Invite family members with a code or link',
      'Share with everyone, or only the people you choose',
      'Notes, reminders and shared checklists',
      'Spots overlapping plans, in Arabic and English',
    ],
    action: {
      label: 'Notify me',
      form: {
        title: 'Hear when CorvaCalendar opens.',
        intro: 'Leave your email or mobile number and we’ll tell you when it’s open to the public.',
        message: 'Please notify me when CorvaCalendar is available.',
      },
    },
  },
  {
    id: 'family-account',
    name: 'Family Account',
    kind: 'Household money',
    badge: 'Coming soon',
    soon: true,
    title: 'Know what you can safely spend today.',
    text: 'Your bank balance doesn’t show the bills still to come. Family Account sets aside what you owe and shows the amount that is safe to spend until payday.',
    features: [
      'A clear “safe to spend” amount, updated as you go',
      'Shared accounts, bills, budgets and savings goals',
      'Check what a purchase would change before you buy',
      'Add expenses offline, in four languages',
    ],
    action: {
      label: 'Notify me',
      form: {
        title: 'Hear when Family Account opens.',
        intro: 'Leave your email or mobile number and we’ll tell you when it’s open to the public.',
        message: 'Please notify me when Family Account is available.',
      },
    },
  },
];

export const steps = [
  {
    when: 'Stage 1 · Weeks 1–2',
    title: 'Discover',
    text: 'We sit with your team and your users, map what exists today, and agree on the one outcome the first release has to deliver.',
    tags: ['User interviews', 'Systems audit', 'Scope & roadmap'],
  },
  {
    when: 'Stage 2 · Weeks 2–4',
    title: 'Design',
    text: 'Flows, wireframes and a clickable prototype, tested with real people before a line of production code is written.',
    tags: ['Wireframes', 'Design system', 'Prototype tests'],
  },
  {
    when: 'Stage 3 · Weeks 4–12',
    title: 'Build',
    text: 'Two-week sprints with a working build at the end of each one. You see progress on your own phone, not in a status report.',
    tags: ['React Native', 'Node.js APIs', 'MongoDB', 'CI/CD'],
  },
  {
    when: 'Stage 4 · Ongoing',
    title: 'Launch & scale',
    text: 'App Store and Play Store release, monitoring from day one, and a steady roadmap of improvements driven by real usage data.',
    tags: ['Store release', 'Observability', 'Growth roadmap'],
  },
];

export const services = [
  {
    id: 'web',
    kicker: 'Web',
    tab: 'Web platforms',
    title: 'Fast, accessible web products',
    text: 'Marketing sites, customer portals and internal tools that load quickly, rank well and are easy for your team to update.',
    deliverables: [
      ['Marketing site & CMS', '4–6 wks'],
      ['Customer portal', '8–12 wks'],
      ['Accessibility audit (WCAG 2.2 AA)', '1–2 wks'],
    ],
    stack: ['React', 'Next.js', 'Node.js', 'Edge hosting'],
  },
  {
    id: 'mobile',
    kicker: 'Mobile',
    tab: 'Mobile apps',
    title: 'One codebase, both stores',
    text: 'Native-feeling iOS and Android apps from a single React Native codebase, with offline support, push notifications and over-the-air updates.',
    deliverables: [
      ['MVP app (iOS + Android)', '10–14 wks'],
      ['App Store & Play Store release', '1 wk'],
      ['Ongoing release train', 'monthly'],
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Push & OTA'],
  },
  {
    id: 'data',
    kicker: 'Backend',
    tab: 'APIs & data',
    title: 'APIs that stay up under load',
    text: 'Node.js services and MongoDB data models designed for the queries you actually run, with monitoring and alerting wired in from the first deploy.',
    deliverables: [
      ['REST / GraphQL API', '6–10 wks'],
      ['Data model & migration', '2–4 wks'],
      ['Performance review', '1–2 wks'],
    ],
    stack: ['Node.js', 'MongoDB', 'Redis', 'OpenTelemetry'],
  },
  {
    id: 'brand',
    kicker: 'Identity',
    tab: 'Brand & design',
    title: 'Identity that carries across screens',
    text: 'Logo, color, type and a component library, built once and shared by your website, your app and your pitch deck.',
    deliverables: [
      ['Logo & visual identity', '3–4 wks'],
      ['Design system & tokens', '3–5 wks'],
      ['Brand guidelines', '1 wk'],
    ],
    stack: ['Figma', 'Design tokens', 'Storybook'],
  },
];

export const cases = [
  {
    tag: 'Performance · API & Backend',
    figure: '60', unit: '%',
    title: 'Performance improvement achieved through API optimization..',
    quote: 'We optimize your code , APIs, database access, and backend services to reduce response times and improve scalability. Performance monitoring can also be integrated to provide ongoing visibility into application health, response times, and potential bottlenecks.',
    //cite: 'Head of Digital, Larkspur Bank (placeholder)',
  },
  {
    tag: 'Design · Flexibility & Ownership',
    figure: 'Flex', unit: 'ibility',
    title: 'Great design without unnecessary vendor lock-in.',
    quote: 'We deliver consistent design systems tailored to each customer’s brand, with excellent feedback on usability &experience. When required, we are comfortable to provide customers with a copy of their solution’s source code, giving them transparency, and long-term control.',
    //cite: 'CTO, Okapi Logistics (placeholder)',
  },
  {
    tag: 'Banking & Fintech · Security',
    figure: 'SEC', unit: 'URE',
    title: 'Security is built into the architecture from day one.',
    quote: 'Our experience delivering solutions for banks means security is considered throughout the entire development lifecycle. Authentication, encryption, secure communications, API protection, sensitive-data handling, and auditability are designed into the solution.',
    //cite: 'Product Lead, Meridian Health (placeholder)',
  },
];
