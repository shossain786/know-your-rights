import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: { en: 'Know Your Rights', bn: 'নিজের অধিকার জানুন' },
      // English lives at /, Bengali at /bn/. Add Hindi with: hi: { label: 'हिन्दी', lang: 'hi' }
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        bn: { label: 'বাংলা', lang: 'bn' },
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        { slug: 'arrest' },
        { slug: 'fir' },
        { slug: 'harassment' },
        { slug: 'work' },
        { slug: 'money' },
        { slug: 'property' },
        { slug: 'helplines' },
      ],
    }),
  ],
});
