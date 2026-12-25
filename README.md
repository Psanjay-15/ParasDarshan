# Paras Darshan · Mandor Group

Animated project website. React, styled-components, JavaScript and Vite, with GSAP for motion and Lenis for smooth scrolling.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
npm run media    # rebuild responsive images from media-src/
```

## Structure

```
media-src/              master renders (input for `npm run media`)
public/media/           generated images (960 / 1920 / 3840)
src/
  components/
    chat/               enquiry assistant (Saul) and lead form
    layout/             header, mobile menu, footer
    motion/             heading reveal, scroll-inked text, wave edge, wave curtain
    ui/                 buttons, pictures, video, lists, section layout
  data/                 all copy, prices, facts, navigation and chat answers
  hooks/                transition, chat and scroll-lock hooks
  lib/                  GSAP setup, smooth scroll, preload, tower geometry, chat helpers
  providers/            page transition and chat state
  sections/             one folder per section of the page
  styles/               brand tokens, media queries, global styles
```

## Editing content

Facts and prices live in `src/data/project.js`. Prices are EOI-phase values and must always appear with `EOI_NOTE`.
Chat answers live in `src/data/chatKnowledge.js`.

## Replacing media with 4K masters

The current renders are 1600 px wide and the script enlarges them. To upgrade, put the 4K file in `media-src/` under the
same name and run `npm run media`. Keep the framing of `tower-cutout.png`: the floor highlights in `src/lib/towerBand.js`
are mapped to it. The moving clouds are painted by `scripts/make-sky.mjs`; `scripts/make-hero-scene.mjs` puts the tower under that sky.

## Connecting enquiries

Copy `.env.example` to `.env.local` and set `VITE_CHAT_ENDPOINT` (lead webhook) or `VITE_CHAT_EMBED` (callSaul script).
Until then the lead form opens the visitor's email app with a message to the sales address. Nothing is stored.

## Motion

Visitors with "reduce motion" turned on get a still version: no smooth scroll, no zooms, no moving clouds.
