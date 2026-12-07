import { defineConfig, passthroughImageService } from 'astro/config';
import react from '@astrojs/react';

import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), tailwind()],
  // `sharp` is not a direct dependency of this project, so the default image
  // service cannot run at build time. Images under src/assets/images/projects
  // are already exported as WebP at their display size; `astro:assets` still
  // fingerprints them and writes their width and height. To get resized
  // variants, add `sharp` to the dependencies and remove this block.
  image: {
    service: passthroughImageService()
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['es', 'en']
  },
  routing: {
    prefixDefaultLocale: false
  }
});
