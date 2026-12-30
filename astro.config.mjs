import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://shossain786.github.io',
  // GitHub Pages serves the site under /know-your-rights/. Local previews stay at /.
  base: process.env.BASE_PATH || '/',
  integrations: [
    starlight({
      title: { en: 'Know Your Rights', bn: 'নিজের অধিকার জানুন' },
      // English lives at /, Bengali at /bn/. Add Hindi with: hi: { label: 'हिन्दी', lang: 'hi' }
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        bn: { label: 'বাংলা', lang: 'bn' },
      },
      components: { Footer: './src/components/Footer.astro' },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { slug: 'arrest' },
        { slug: 'fir' },
        { slug: 'harassment' },
        { slug: 'work' },
        { slug: 'money' },
        { slug: 'property' },
        { slug: 'consumer' },
        { slug: 'rti' },
        { slug: 'helplines' },
      ],
    }),
  ],
});
