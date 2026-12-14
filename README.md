# Lotling landing page

Lotling's website: a Next.js 16 app, separate from the Expo app at the repo root. Lotling itself is a phone app only
(Android and iPhone), so this is its one home on the web: the store links (coming soon until they're set), early
access, the contact form, the privacy pages, the MT5 EA download (`public/LotlingSync.ex5`), buddy invite links
(`app/buddy`) and the auth emails' pictures (`public/email/`). See the root README's "Landing page" section for how
it's deployed.

> **Two repositories.** This folder is copied, with its history, to its own repository,
> [mikeminoza/lotling](https://github.com/mikeminoza/lotling), which Vercel deploys. Make changes in `landing/` of
> [mikeminoza/PnL-Tracker](https://github.com/mikeminoza/PnL-Tracker), push them, then run `node scripts/publish.mjs landing`
> there to copy them across. Don't commit to `lotling` directly: the next copy would be refused.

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
- `components/day-demo.tsx`: the hero's sample trading day, with the mascot's mood following it. The opening
  animation is CSS in `app/globals.css` (the `data-intro` rules), so it plays from the first paint.
  `components/scroll-moments.tsx`: the equity curve, the rule bars and the level strip, each animated once as it
  scrolls into view. `components/costume-wall.tsx`: try on costumes.
- `lib/seo.tsx`: each page's search and link-preview metadata, and the home page's structured data.
- `app/fonts/`: the fonts, cut down to the weights and widths the site uses (its README says how).
- Motion uses GSAP. It only moves `transform` and `opacity`, and with Reduce Motion on, things appear without moving.
  The hero's day pauses when it's off screen and has a Pause button.
- `public/mascot/`: the mascot drawn by the app itself (`src/components/mascot.tsx`), saved as SVG. If the mascot
  changes, export these again: render each drawing still in the app's web build and save each `<svg>`.
- `lib/costumes.ts` and `lib/demo.ts` copy the costume list, ranks, mood lines and money format from the app; keep them
  in step with `src/lib/game.ts`, `src/lib/quips.ts` and `src/lib/format.ts`.
- The Google Play and App Store links and the contact address come from environment variables (`.env.example`, read
  in `lib/site.ts`). A phone without a store link shows as coming soon; with neither out, the buttons ask for early
  access and the EA download link is hidden (the file is still served, for testers' apps).
