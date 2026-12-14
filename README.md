# Lotling landing page

The marketing site for Lotling: a Next.js 16 app, separate from the Expo app at the repo root (which is the web app
itself). See the root README's "Landing page" section for how it's deployed.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

- `app/page.tsx`: every section of the home page. `app/privacy` and `app/delete-account`: the policy pages, laid out
  by `components/doc.tsx`. `components/site-chrome.tsx`: the header and footer they share. `app/layout.tsx`: fonts
  (Archivo stretched for headlines, Inter like the app) and metadata. `app/opengraph-image.tsx`: the link preview.
- `components/message-form.tsx` and `app/actions.ts`: the contact, early-access and delete-account forms. The server
  action checks each message and hands it to `public.submit_site_message` in Supabase, which checks it again.
- `components/day-demo.tsx`: the hero's sample trading day, with the mascot's mood following it.
  `components/hero-intro.tsx`: the opening animation. `components/scroll-moments.tsx`: the equity curve, the rule
  bars and the level strip, each animated once as it scrolls into view. `components/costume-wall.tsx`: try on costumes.
- Motion uses GSAP. It only moves `transform` and `opacity`, and with Reduce Motion on, things appear without moving.
  The hero's day pauses when it's off screen and has a Pause button.
- `public/mascot/`: the mascot drawn by the app itself (`src/components/mascot.tsx`), saved as SVG. If the mascot
  changes, export these again: render each drawing still in the app's web build and save each `<svg>`.
- `lib/costumes.ts` and `lib/demo.ts` copy the costume list, ranks, mood lines and money format from the app; keep them
  in step with `src/lib/game.ts`, `src/lib/quips.ts` and `src/lib/format.ts`.
- Links to the web app, the App Store, Google Play and the contact address come from environment variables
  (`.env.example`, read in `lib/site.ts`). Whatever has no address yet shows as coming soon, and with no app at all
  the buttons ask for early access.
