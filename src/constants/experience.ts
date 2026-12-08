export type Highlight = {
  /** Two or three words naming the piece of work. */
  title: string;
  /** What was built or changed, in one sentence. */
  text: string;
};

export type Job = {
  company: string;
  role: string;
  /** Omit when the work has no single place. */
  location?: string;
  period: string;
  /** Still in this role today. */
  current: boolean;
  /** One line saying what the job was about. */
  summary: string;
  /** The items worth reading first. */
  highlights: Highlight[];
  /** Further items, shown folded under "More". */
  more?: Highlight[];
  /** Technology named in the items above. */
  tags: string[];
  photo: string | null;
};

export const jobs: Job[] = [
  {
    company: 'DiAngTech',
    role: 'FullStack Developer',
    location: 'USA',
    period: 'Sep 2025 – Present',
    current: true,
    summary:
      'Frontend work on a legacy Laravel product, and an AI chat application for the insurance industry.',
    highlights: [
      {
        title: 'AI chat for insurance',
        text: 'Built the application with a React frontend, Stripe payments and a streaming response parser.'
      },
      {
        title: 'Legacy Laravel project',
        text: 'Develops frontend modules, new features and UI components.'
      }
    ],
    tags: ['React', 'Laravel', 'Stripe'],
    photo: '/diangtech.jpg'
  },
  {
    company: 'Nexalabs',
    role: 'FrontEnd & Mobile Developer',
    location: 'Dominican Republic',
    period: 'Jul 2025 – Present',
    current: true,
    summary:
      'Dashboards, real-time web apps and a mobile app published on both stores, plus backend services beyond the frontend scope of the role.',
    highlights: [
      {
        title: 'OAuth2 migration',
        text: 'Led the move from Basic Auth: designed the access and refresh token flow, and a retry queue that re-issues failed requests after a token refresh without creating duplicate operations.'
      },
      {
        title: 'Fitlink Gym Owner',
        text: 'Cross-platform mobile app (React Native, Expo) for gym owners to manage memberships, attendance, payments and multi-location operations. Published on the App Store and Google Play for the Dominican Republic market.'
      },
      {
        title: 'Three backend services',
        text: 'Built in Python, AI-assisted end to end, covering core business logic and integrations.'
      },
      {
        title: 'Monitoring and results tracking',
        text: 'Next.js app with complex filters, real-time data visualization over WebSockets, drag-and-drop and PWA support.'
      }
    ],
    more: [
      {
        title: 'Property management SaaS',
        text: 'React dashboard with financial modules, interactive charts, authentication, complex filtering and map integrations.'
      },
      {
        title: 'Cabin rental platform',
        text: 'React dashboard for financial tracking, rental status management and inventory monitoring.'
      },
      {
        title: 'Gym management',
        text: 'Frontend with React, React Query and WebSockets: scheduling, calendar views and real-time updates.'
      },
      {
        title: 'Social media application',
        text: 'Built in React.'
      }
    ],
    tags: [
      'React',
      'Next.js',
      'React Native',
      'Expo',
      'React Query',
      'WebSockets',
      'OAuth2',
      'Python'
    ],
    photo: null
  },
  {
    company: 'Mandao Inc.',
    role: 'FrontEnd Developer',
    location: 'Cuba',
    period: 'Nov 2024 – Sep 2025',
    current: false,
    summary:
      'Frontend developer on the product, and sole developer of its admin dashboard.',
    highlights: [
      {
        title: 'Admin dashboard',
        text: 'Sole developer. Led the decision to migrate state management from Redux and async thunks to React Query, cutting boilerplate and improving cache and server-state handling.'
      },
      {
        title: 'OAuth2 migration',
        text: 'Migrated the authentication system to OAuth2.'
      }
    ],
    tags: ['React', 'React Router', 'Zustand', 'React Query', 'OAuth2'],
    photo: '/mandao.jpg'
  },
  {
    company: 'Freelance',
    role: 'Web Developer',
    period: 'Feb 2024 – Present',
    current: true,
    summary:
      'My own products and client sites, from restaurant menus to a desktop point of sale.',
    highlights: [
      {
        title: 'RistoBay',
        text: 'Co-built with a partner: a restaurant reservations platform in Svelte and Prisma, with an AI assistant exposed via MCP that manages the full booking flow, and automated email notifications through Resend.'
      },
      {
        title: 'Katarogu',
        text: 'Turns Google Sheets into multi-language, multi-currency digital catalogs and restaurant menus, with built-in WhatsApp ordering. Next.js, PostgreSQL, Prisma.'
      },
      {
        title: 'Boxy',
        text: 'Offline-first POS and financial management desktop app. Electron, Vite, React, Hono, Drizzle, SQLite.'
      },
      {
        title: 'Open source: QvaPay',
        text: "Submitted an architecture refactor to QvaPay's mobile app, migrating its Home screen from imperative state to React Query with modular, section-level hooks. The pull request is open and pending maintainer review."
      }
    ],
    more: [
      {
        title: 'Restaurant websites',
        text: 'Euforia Habana, Restaurant Amos and La Mixóloga, with React, Astro and Contentful CMS.'
      },
      {
        title: 'Business sites',
        text: 'TrashToGo, Samu Llanes and Alas Pic: responsive and built with SEO in mind.'
      },
      {
        title: 'SvelteKit projects',
        text: 'With authentication using Lucia, PostgreSQL and Prisma.'
      }
    ],
    tags: [
      'Svelte',
      'SvelteKit',
      'Next.js',
      'Astro',
      'Prisma',
      'PostgreSQL',
      'Electron',
      'MCP'
    ],
    photo: null
  }
];

/** Shown as one quiet row under the roles. */
export const background = [
  {
    label: 'Before software',
    title: "Level A Network and Systems Specialist, UNE (Cuba's electric utility)",
    meta: 'Jan 2023 – Jul 2025 · Cuba',
    text: 'Supervised 20+ electrical line workers in installation, maintenance and repair of power distribution systems, and managed load balancing across electrical grids.'
  },
  {
    label: 'Education',
    title: 'BS in Electrical Engineering',
    meta: 'December 2022',
    text: ''
  }
];
