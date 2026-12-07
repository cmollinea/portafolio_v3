export type Job = {
  company: string;
  location: string;
  role: string;
  period: string;
  photo: string | null;
  highlights: string[];
};

export const jobs: Job[] = [
  {
    company: 'DiAngTech',
    location: 'USA',
    role: 'FullStack Developer',
    period: 'Sep 2025 – Present',
    photo: '/diangtech.jpg',
    highlights: [
      'Working on a legacy Laravel project, developing frontend modules with new features and UI components.',
      'Built an AI-powered chat application for the insurance industry using React, with Stripe payments and a custom streaming response parser.'
    ]
  },
  {
    company: 'Nexa Labs',
    location: 'Rep. Dominicana',
    role: 'FrontEnd Developer',
    period: 'Jul 2025 – Present',
    photo: null,
    highlights: [
      'Designed a property management SaaS dashboard in React — financial modules, interactive charts, auth, complex filters, and map integrations.',
      'Built a monitoring app with Next.js featuring WebSockets, drag-and-drop, and PWA support.',
      'Delivered dashboards for cabin rental, social media, and gym management platforms.'
    ]
  },
  {
    company: 'Mandao Inc.',
    location: 'Cuba',
    role: 'FrontEnd Developer',
    period: 'Nov 2024 – Aug 2025',
    photo: '/mandao.jpg',
    highlights: [
      'Migrated the authentication system to OAuth2, enhancing security and user experience.',
      'Sole developer of an admin dashboard using React, React Router, Zustand, and React Query.',
      'Optimized existing components and collaborated on RESTful API integrations.'
    ]
  },
  {
    company: 'Freelance',
    location: 'Remote',
    role: 'Web Developer',
    period: 'Feb 2024 – Present',
    photo: null,
    highlights: [
      'Built restaurant and business websites using React, Astro, and Contentful CMS.',
      'Created Katarogu — transforms CSV spreadsheets into static digital menus and catalogs.',
      'SvelteKit projects with LuciaAuth, PostgreSQL, and Prisma ORM for robust auth.'
    ]
  }
];
