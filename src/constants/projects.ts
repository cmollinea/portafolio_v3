import type { ImageMetadata } from 'astro';
import cubautomotive from '../assets/images/projects/cubautomotive-home.webp';
import boxy from '../assets/images/projects/boxy-pos.webp';
import katarogu from '../assets/images/projects/katarogu.webp';
import ristobay from '../assets/images/projects/ristobay-home.webp';
import jvcMotors from '../assets/images/projects/jvcmotors.webp';
import endonde from '../assets/images/projects/endonde.webp';
import overseer from '../assets/images/projects/overseer.webp';
import rachel from '../assets/images/projects/rachel-velazquez.webp';
import cubautomotiveOnix from '../assets/images/logos/cubautomotive-onix.svg';
import cubautomotiveMarfil from '../assets/images/logos/cubautomotive-marfil.svg';
import boxyMark from '../assets/images/logos/boxy.webp';
import kataroguMark from '../assets/images/logos/katarogu.webp';
import endondeColor from '../assets/images/logos/endonde-color.svg';
import endondeWhite from '../assets/images/logos/endonde-white.svg';
import jvcBlack from '../assets/images/logos/jvc-black.webp';
import jvcWhite from '../assets/images/logos/jvc-white.webp';
import overseerMark from '../assets/images/logos/overseer.svg';
import rachelMark from '../assets/images/logos/rachel.webp';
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

export type ProjectLogo = {
  /** Shown on the light theme, and on both when there is no dark variant. */
  light: ImageMetadata;
  /** Shown on the dark theme instead of `light`. */
  dark?: ImageMetadata;
  /** The file already is a filled tile, so it needs no box around it. */
  tile?: boolean;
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
  /** The project's own mark. Omit to show `monogram` on a neutral tile. */
  logo?: ProjectLogo;
  /** One or two letters used when there is no confirmed mark. */
  monogram?: string;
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
    logo: { light: cubautomotiveOnix, dark: cubautomotiveMarfil, tile: true },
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
    logo: { light: boxyMark },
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
    logo: { light: kataroguMark },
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
    monogram: 'RB',
    name: 'RistoBay',
    summary:
      'Restaurant reservations platform with two sides: operators manage zones, tables, service schedules and reservations, and guests book a table step by step and can cancel. An AI assistant exposed through MCP can manage the booking flow, and email notifications are automated.',
    kind: 'Team project',
    role: 'Co-developer (with a partner)',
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
    monogram: 'AR',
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
    logo: { light: jvcBlack, dark: jvcWhite },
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
    logo: { light: endondeColor, dark: endondeWhite },
    name: 'endonde',
    summary:
      'A map to find useful nearby places in Cuba, with admin tools to keep the data current.',
    kind: 'Own product',
    stack: ['Next.js', 'MapLibre GL', 'Prisma', 'better-auth', 'Tailwind'],
    status: 'Live',
    link: { href: 'https://endonde.vercel.app', label: 'endonde.vercel.app' },
    image: endonde,
    imageAlt:
      'endonde brand card with its map-pin logo and an outline of Cuba'
  },
  {
    slug: 'overseer',
    logo: { light: overseerMark, tile: true },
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
    monogram: 'KU',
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
    logo: { light: rachelMark },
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

/** The four products linked from the hero, in this order. */
const nowShippingSlugs = ['cubautomotive', 'boxy', 'katarogu', 'endonde'];

export const nowShipping = nowShippingSlugs
  .map((slug) => featuredProjects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project?.link));
