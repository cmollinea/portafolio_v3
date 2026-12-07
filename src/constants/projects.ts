import type { ImageMetadata } from 'astro';
import cubautomotive from '../assets/images/projects/cubautomotive-home.webp';
import boxy from '../assets/images/projects/boxy-pos.webp';
import katarogu from '../assets/images/projects/katarogu.webp';
import ristobay from '../assets/images/projects/ristobay-home.webp';
import jvcMotors from '../assets/images/projects/jvcmotors.webp';
import endonde from '../assets/images/projects/endonde.webp';
import overseer from '../assets/images/projects/overseer.webp';
import rachel from '../assets/images/projects/rachel-velazquez.webp';
import kilahUi from '../assets/images/projects/kilahui.webp';

export type ProjectKind =
  | 'Own product'
  | 'Client work'
  | 'Team project'
  | 'Developer tool'
  | 'Open source';

export type ProjectStatus = 'Live' | 'In development' | 'Early development';

export type ProjectLink = {
  /** Where the link goes. */
  href: string;
  /** What the visitor reads, e.g. the bare domain. */
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One or two plain sentences saying what it does. */
  summary: string;
  kind: ProjectKind;
  /** His part in it, when it is not a solo build. */
  role?: string;
  stack: string[];
  status: ProjectStatus;
  year?: number;
  /** Omit when there is nothing public to open. */
  link?: ProjectLink;
  /** Omit to render a typographic plate instead of a picture. */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Short line shown on a typographic plate, under the name. */
  plateNote?: string;
};

/** Main plates of the work section, in display order. */
export const featuredProjects: Project[] = [
  {
    slug: 'cubautomotive',
    name: 'Cubautomotive',
    summary:
      'Vehicle classifieds for Cuba: cars, motorcycles, tricycles and trucks. Buyers search by type, make, province and price, see how each price rates against similar listings, and contact the seller directly.',
    kind: 'Own product',
    stack: ['SvelteKit', 'Svelte 5', 'Prisma', 'PostgreSQL', 'Tailwind'],
    status: 'Live',
    year: 2026,
    link: { href: 'https://cubautomotive.com', label: 'cubautomotive.com' },
    image: cubautomotive,
    imageAlt:
      'Cubautomotive home page with a search bar for vehicle type, make and maximum price'
  },
  {
    slug: 'boxy',
    name: 'Boxy',
    summary:
      'Offline-first point of sale and stock control for small merchants, built as a desktop app. It can also serve a web app on the local network for staff and customers. Ships as .deb and .exe installers.',
    kind: 'Own product',
    stack: [
      'Electron',
      'React 19',
      'TypeScript',
      'SQLite + Drizzle',
      'Hono',
      'TanStack Router/Query'
    ],
    status: 'Live',
    year: 2026,
    link: { href: 'https://erpboxy.vercel.app', label: 'erpboxy.vercel.app' },
    image: boxy,
    imageAlt:
      'Boxy point of sale screen with a product grid on the left and the cart and total on the right'
  },
  {
    slug: 'katarogu',
    name: 'Katarogu',
    summary:
      'Turns a Google Sheets spreadsheet into a shareable catalog or restaurant menu for small businesses.',
    kind: 'Own product',
    stack: ['Next.js', 'Prisma', 'better-auth', 'Tailwind', 'Telegram bot'],
    status: 'Live',
    link: { href: 'https://www.katarogu.app', label: 'katarogu.app' },
    image: katarogu,
    imageAlt: 'Katarogu logo in orange on a light background'
  },
  {
    slug: 'ristobay',
    name: 'RistoBay',
    summary:
      'Restaurant reservations platform with two sides. Operators manage zones, tables, service schedules and reservations; guests book a table step by step (date and time, zone, occasion, details) and can cancel. Organizations can invite members.',
    kind: 'Team project',
    role: 'Co-developer (team of three)',
    stack: [
      'SvelteKit',
      'Svelte 5',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Tailwind',
      'Playwright'
    ],
    status: 'Live',
    year: 2026,
    link: { href: 'https://ristobay.vercel.app', label: 'ristobay.vercel.app' },
    image: ristobay,
    imageAlt:
      'RistoBay home page reading "Your dining room, your rules" beside a photo of a restaurant dining room'
  },
  {
    slug: 'ar-caribbean-express',
    name: 'AR Caribbean Express',
    summary:
      'Storefront and admin panel for a wholesale food catalog serving Cuba, the US and the Caribbean. Customers close their orders through WhatsApp; there is no in-app payment.',
    kind: 'Client work',
    stack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'HeroUI',
      'Cloudflare R2'
    ],
    status: 'In development',
    year: 2026,
    plateNote: 'Wholesale food catalog · Orders through WhatsApp'
  },
  {
    slug: 'jvc-motors',
    name: 'JVC Motors',
    summary:
      'Bilingual (English and Spanish) used-car dealership site with an inventory admin, for a dealer in Miami.',
    kind: 'Client work',
    stack: [
      'Next.js',
      'Prisma',
      'PostgreSQL',
      'better-auth',
      'next-intl',
      'Playwright'
    ],
    status: 'In development',
    year: 2026,
    image: jvcMotors,
    imageAlt:
      'JVC Motors Corp share card reading "Find your next car" next to the dealership logo'
  },
  {
    slug: 'endonde',
    name: 'endonde',
    summary:
      'A map to find useful nearby places in Cuba, with admin tools to keep the data current.',
    kind: 'Own product',
    stack: ['Next.js', 'MapLibre GL', 'Prisma', 'better-auth', 'Tailwind'],
    status: 'In development',
    image: endonde,
    imageAlt:
      'endonde brand card with its map-pin logo and an outline of Cuba'
  },
  {
    slug: 'overseer',
    name: 'Overseer',
    summary:
      'A local web app to watch and drive the terminals on your machine from a browser. Built for following AI agents running in tmux.',
    kind: 'Developer tool',
    stack: ['Bun', 'Hono', 'React', 'Vite', 'xterm.js'],
    status: 'Early development',
    image: overseer,
    imageAlt:
      'Overseer brand card with a terminal icon and the line "Your remote control for terminals"'
  }
];

/** Smaller cards shown under the plates. */
export const secondaryProjects: Project[] = [
  {
    slug: 'kilahui',
    name: 'KilahUI',
    summary:
      'Open-source collection of pre-built HTML elements styled with Tailwind.',
    kind: 'Open source',
    stack: ['HTML', 'Tailwind'],
    status: 'Live',
    link: {
      href: 'https://countinkly.vercel.app/T8mkHeMRvh?source=Portfolio',
      label: 'kilahui.vercel.app'
    },
    image: kilahUi,
    imageAlt: 'KilahUI wordmark on a dark background'
  },
  {
    slug: 'rachel-velazquez',
    name: 'Rachel Velázquez',
    summary:
      'Bilingual portfolio site with a small CMS for a marketing professional.',
    kind: 'Client work',
    stack: ['Next.js', 'React 19', 'Supabase', 'Tailwind'],
    status: 'In development',
    image: rachel,
    imageAlt:
      'esrachel share card reading "Your brand should look as strong as it actually works"'
  }
];

/** Products with a public address, linked from the hero. */
export const nowShipping = featuredProjects.filter(
  (project) => project.status === 'Live' && project.link
);
