# Portfolio

The portfolio of Rey Terence Egoc, QA and delivery lead. Every page is plain HTML made at build time.

## Change the words

All text is in `src/content.ts`. After a change, run `npm test`.

## Add a story

Add it to `stories` in `src/content.ts` and put its screenshots in `public/shots/<slug>/`. It appears on the site only when `published` is `true`. This repository is public, so add a client's story only after the client agrees.

`npm run build:all-stories` makes a copy with every story in `dist-all/`.

## Commands

- `npm install`: install the tools (Node 22)
- `npm run build`: make the site in `dist/`
- `npm test`: build both versions and run every check (needs `pdftotext` and, on a new computer, `npx playwright install chromium`)
- `node tests/server.mjs dist 4173`: look at the built site at http://localhost:4173

## Private names

`PRIVATE_WORDS="name one,name two" npm test` also checks that those names appear nowhere on the site.

## Replace the resume

`python3 scripts/make-resume.py <original.pdf>` makes a copy without the phone number. Never commit the original.

## Hosting

Import the repository in Vercel. Settings are in `vercel.json`. Set `SITE_URL` only for a custom domain.
