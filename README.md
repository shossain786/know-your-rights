# Know Your Rights

Website: https://shossain786.github.io/know-your-rights/

Plain-language legal information for people in India, in English and Bengali.
This is a draft: no lawyer has reviewed it, and the Bengali has not been checked by a fluent reader.

## Run it

    npm install
    npm run dev

Then open http://localhost:4321 (Bengali is at /bn/).

## Edit it

- English pages: `src/content/docs/`
- Bengali pages: `src/content/docs/bn/`, with the same file names
- A page with no translation shows the English text with a notice.

When a law changes, update both languages, the sources and the "Last checked" date.

## Publish it

Every push to `main` updates the website through GitHub Actions (`.github/workflows/deploy.yml`).
In page text, link to other pages with relative links such as `../fir/`, so they work on the website.
