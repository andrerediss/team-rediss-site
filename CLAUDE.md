# CLAUDE.md

Technical guidance for work in this repository.

## Commands

```bash
# Development
npm run dev          # Start Vite development server
npm run build        # Production build
npm run build:dev    # Development-mode build
npm run preview      # Preview Vite build locally
npm run start        # Run the SSR server
npm run lint         # ESLint
npm run format       # Prettier (write)
```

There are no tests in this project.

Use Node 22, as defined in `.nvmrc`. For a new checkout, install dependencies with `npm ci --ignore-scripts` before reviewing package scripts.

## Architecture

This is a marketing site for Andre Rediss (Personal Trainer and Muay Thai Coach), built with TanStack Start on Vite and served by a Node SSR server.

**Stack:**
- **TanStack Start** (SSR-capable React meta-framework) + **TanStack Router** (file-based routing)
- **Tailwind CSS v4** with `@theme inline` — all design tokens are CSS custom properties in `src/styles.css`, not `tailwind.config.*`
- **shadcn/ui** components (Radix UI primitives) live in `src/components/ui/` — these are vendored, edit in place
- **Vite** configured via `@lovable.dev/vite-tanstack-config`; production SSR is served by `server.mjs`

**Routing:** TanStack Router file-based. `src/routeTree.gen.ts` is auto-generated and must not be edited by hand. Routes live in `src/routes/`. The root layout (`__root.tsx`) sets the HTML shell, `<head>` defaults, and 404 handler. Each route can override `head()` meta. Parent routes that have children render an `Outlet`; for example, `treinar/turma.tsx` is the layout for the turma page. Route `head()`s use `pageSeo()` from `src/lib/seo.ts`, which sets title, description, canonical, and the Open Graph/Twitter tags so pages do not inherit the home preview.

**Design system:** Defined entirely in `src/styles.css`.
- All colors use `oklch` format. The site is dark-only (`:root` has dark values; `.dark` block is unused boilerplate from the template).
- Primary brand color: `oklch(0.553 0.214 27.5)` (red).
- Display font: `Barlow Condensed` / `Bebas Neue`; body font: `DM Sans` — loaded from Google Fonts.
- `--gradient-dark` CSS variable used for the hero background.
- Scroll-reveal animation: add `fade-up` class + attach the `useReveal` hook ref to trigger `.in-view` via `IntersectionObserver`.

**Home route (`src/routes/index.tsx`):** The page uses inline section components: `Hero → Bio → Services → Faq → CTAFooter → WebDevPromo → FooterBar`. Contact links are module-level constants at the top of the file.

**FAQ (`Faq` in `src/routes/index.tsx`):** Questions and answers live in `getFaqItems()`, which feeds both the visible list and the `FAQPage` JSON-LD, so they never diverge. Each item uses native `<details>` so closed answers stay in the server-rendered HTML for search engines and AI crawlers; do not swap it for the shadcn/Radix Accordion, which unmounts closed content. The answers repeat facts from other pages (plan prices in `treinar/personal/index.tsx` and `treinar/muaythai/index.tsx`, the Academia Moinhos Fitness address, CREF, the turma status): when one of those changes, update the FAQ too. Hours are described only as "segunda a sexta, à tarde e à noite" because the exact window lives in n8n. The trial class (aula experimental) is free for both Personal and Muay Thai particular, as confirmed by the owner in Dec 2026; the FAQ states this. The turma answer must follow the turma rules below (no start date, no promised spot).

**Turma flow:** There is a single Muay Thai turma waiting list at `/treinar/turma` (`src/routes/treinar/turma/index.tsx`), with no gym named. It collects name, WhatsApp, age, and preferred shift and posts to `/webhook/interesse/turma`, which stores rows in the `interessados_turma_muay_thai` Data Table. The former per-gym pages (`studio-top-fitness`, `ct-ishigeki`) were removed; `server.mjs` 301-redirects their URLs to `/treinar/turma`. The `/webhook/interesse/turma-ishigeki` webhook is no longer used by the site. The turma has not started: the page reads "Em breve" and must not announce a start date or location until it is confirmed. The form is a waiting list only — it must not promise a spot or an enrollment, and must not redirect users to WhatsApp.

When the turma opens, update `/treinar/turma`, the card in `/treinar`, and the meta descriptions of both routes.

**SEO files:** `public/sitemap.xml` lists every public page (update it when adding or removing routes). `server.mjs` serves `.xml`/`.txt` with proper content types and 301-redirects trailing-slash URLs to the canonical path. The share image is `public/og-image.jpg`; favicons are `public/favicon.ico`, `public/icon-192.png`, and `public/apple-touch-icon.png`.

**Booking flow:** `/treinar/personal/agendar` and `/treinar/muaythai/agendar` render `BookingCalendar`, which reads free slots from `/webhook/slots/...` and posts the booking to `/webhook/agendar/...`. All n8n webhooks live on `https://n8n.marcaki.com` and are unauthenticated — never put anything but public form input through them.

Slot fetching lives in `src/lib/slots.ts` (`SLOTS_ENDPOINTS`, `fetchSlots`, `prefetchSlots`, `invalidateSlots`). The plan pages (`/treinar/personal`, `/treinar/muaythai`) prefetch slots on mount so the calendar opens with data ready; the response is reused for 60 s and invalidated after a confirmed booking. While slots load, `BookingCalendar` shows "Carregando horários disponíveis…". The n8n slots endpoints only allow the `andrerediss.com` origin (CORS), so slots fail to load from `localhost`.

Working hours are configured in n8n, not in this repo. Only free slots are offered: anything already on the "Trabalho" Google Calendar is blocked.
- **Personal** (`[Personal] Slots Disponíveis`): `START_HOUR` / `END_HOUR` / `WORKING_DAYS` constants in the "Calcula Slots Livres" Code node. Currently 14:00 to 22:00 (last class at 21:00), Monday to Friday.
- **Muay Thai** (`[Muay Thai] Slots Disponíveis`): the `Disponibilidade` tab of the `Muay_Thai_Particular_Disponibilidade` Google Sheet, with one row per weekday and hour (`dia_semana` without accents, `horario`, `disponivel` TRUE/FALSE). Currently 14:00 to 21:00, Monday to Friday. Keep rows ordered by day and hour, above the legend.
- The `[Personal]` / `[Muay Thai] Confirmar Agendamento` workflows do not validate the hour; they only create the Calendar event and send the WhatsApp messages.
- The personal Telegram assistant (`[Assistente] Aviso de Novo Agendamento`, documented in `../assistente/README.md`) reads these Calendar events and depends on their format: summary `Aula Experimental — <Modalidade> — <Nome>` and a description containing `WhatsApp: <número>` and `Agendado pelo site`. If you change that format in either `Confirmar Agendamento` workflow, update the "Monta Aviso" node too; otherwise the booking alert stops silently. The assistant's daily summary and `/agenda` also use the same 14:00–22:00 window as `[Personal] Slots Disponíveis`, so keep them in sync.

**`calcYears` utility (`src/lib/years.ts`):** Computes years from birth year + starting age, accounting for the April 6 birthday. Martial arts practice starts at age 10 and Muay Thai coaching at 18 (`MARTIAL_ARTS_START_AGE`, `COACHING_START_AGE`). Never hardcode a year count such as "27 anos": page text and meta descriptions (including the defaults in `__root.tsx`) use `martialArtsYears()` or `calcYears()`, so they change by themselves every April 6. Fixed dates in the CV (2009, 2011, 2015…) stay as plain text.

**About page (`src/routes/sobre.tsx`):** Facts come only from the owner's CV in `docs/sobre-andre-rediss.md`; keep the two in sync and do not add titles or numbers that are not there. Refereeing is written in the past tense.

## Deployment

Deploys through EasyPanel (service `team-rediss-site`) with Nixpacks 1.41.0, from the `main` branch with build path `/`. The install, build, and start commands (`npm install`, `npm run build`, `npm run start`) are set both in `nixpacks.toml` and in the EasyPanel build settings — keep them in sync.

The production runtime is Node 22, set in two places that must always agree: `.nvmrc` (`22`) and EasyPanel's "Pacotes Nix" field (`nodejs_22`). Do not remove `.nvmrc`: without it Nixpacks falls back to its default `nodejs_18`, which has been removed from Nix as end-of-life, and the build fails with `Node.js 18.x has reached End-Of-Life and has been removed`. To change the Node version, change both together.

Do not add a second Node package (for example `nodejs_20`) or `NIXPACKS_NODE_VERSION` in EasyPanel, and do not re-add `nixPkgs` to `nixpacks.toml`. Two Node versions in the same Nix environment cause a dependency-file conflict during image creation. The canonical production domain is `https://andrerediss.com`.

## Pending: Vite 8 migration

Do this in its own branch and session, never bundled with other changes; the booking flow must keep working.

**Current state (Dec 2026):** `vite` `~7.3.8` and `@tanstack/react-start` `~1.168.61` are pinned with `~` on purpose. That is the newest TanStack Start that still accepts Vite 7 and already fixes the critical advisories (reflected XSS in server functions, seroval). Plain `npm audit fix` fails with a peer conflict because newer TanStack Start wants Vite 8; do not use `--force` or `--legacy-peer-deps`. `npm audit` still reports about 11 high advisories, mostly build-time tooling (`@cloudflare/vite-plugin`, `wrangler`, `miniflare`, `sharp`, `undici`), which go away with the upgrade.

**What has to move together:**
- `vite` 7 → 8. Vite 8 replaces Rollup/esbuild with Rolldown, so the build output can change.
- `@vitejs/plugin-react` 5 → 6 (6 requires Vite 8).
- `@lovable.dev/vite-tanstack-config` 1.5 → 2.x. Version 2 adds a `nitro` peer dependency, which changes how the SSR server is built. This is the main risk.
- `@tanstack/react-start` and `@tanstack/react-router` to current versions (remove the `~` pins).
- `@tailwindcss/vite`, `@cloudflare/vite-plugin` and `vite-tsconfig-paths` already accept Vite 8. `cloudflare: false` is set in `vite.config.ts`, so check whether `@cloudflare/vite-plugin` can be dropped.

**Main risk:** `server.mjs` imports `./dist/server/server.js` and serves `dist/client`. If the new config (nitro) changes the output paths or the server entry's shape (`handler.fetch`), production breaks. Adapt `server.mjs` instead of changing `nixpacks.toml` or the EasyPanel commands; if those must change, keep both in sync (see Deployment).

**Checklist before merging to `main`:**
1. `nvm use` (Node 22), `npm ci --ignore-scripts`, `npm run build`, `npx tsc --noEmit -p .`.
2. `PORT=3100 node server.mjs` and check every route in `public/sitemap.xml` (200 + correct `<title>`/canonical), the 404 page, the 301 redirects (`/treinar/`, `/treinar/turma/studio-top-fitness`, `/treinar/turma/ct-ishigeki/interesse`) and the content types of `sitemap.xml`, `robots.txt`, `favicon.ico`, `og-image.jpg`.
3. Browser test of both booking flows (`/treinar/personal/agendar`, `/treinar/muaythai/agendar`) and the turma form, with the POSTs to `/webhook/agendar/...` and `/webhook/interesse/...` intercepted so no real booking or signup is created. Slots only load from localhost with CORS disabled in the test browser (e.g. Chromium `--disable-web-security`).
4. Compare screenshots (mobile and desktop) against production: the look must not change.
5. After deploy, repeat steps 2 and 3 against `https://andrerediss.com`.

## Pending: search and AI visibility (next session)

Done so far (Dec 22, 2026, all deployed to production):
- Security: `@tanstack/react-start` 1.168.61 and `vite` 7.3.8 (no critical advisories left; see the Vite 8 section).
- Technical SEO: per-route `pageSeo()`, favicons, `og-image.jpg`, WebP hero image, visible home `h1`, `Person` + `LocalBusiness` JSON-LD, correct content types for `sitemap.xml`/`robots.txt`, 301 for trailing slashes, Portuguese 404 and error pages.
- Turma reduced to a single waiting list at `/treinar/turma` (old per-gym URLs redirect there).
- Home FAQ section with `FAQPage` JSON-LD, including that the trial class is free.
- About page `/sobre` (Dec 23, 2026), and year counts computed everywhere, including meta descriptions.
- Sitemap submitted to Google Search Console by the owner. Still to do, mostly outside this repo and by the owner's accounts (Claude can guide but not log in):

1. **Bing Webmaster Tools** (https://www.bing.com/webmasters): add `andrerediss.com`, ideally by importing it from Google Search Console, then submit `https://andrerediss.com/sitemap.xml`. ChatGPT search and Copilot rely on Bing's index.
2. **Bing Places for Business** (https://www.bingplaces.com): create the listing, or import it from the Google Business Profile if one exists.
3. **Apple Business Connect** (https://businessconnect.apple.com): create the listing for Apple Maps and Siri.
4. **Google Business Profile**: confirm it exists and is complete (category "Personal trainer", Guaíba service area, site link, WhatsApp, photos), and ask students for reviews that mention the modality and Guaíba.
5. Use the same business name, phone (+55 51 98922-5787), city, and site URL in every listing and on Instagram.
6. Baseline check: ask ChatGPT, Gemini, and Perplexity "personal trainer em Guaíba" and "muay thai em Guaíba", record the answers, and repeat in 1 to 2 months.

If a listing gives a verification code or meta tag for the site, add it to the root `head()` in `src/routes/__root.tsx` (or as a file in `public/`), then build and test as usual.

## Pending: site content for local search and AI (later session)

Goal: rank for searches such as "muay thai em Guaíba" and "personal trainer perto de mim", and be cited by AI search. Start with the `seo-audit` skill (its `references/` cover technical SEO, on-page/E-E-A-T and local SEO) to confirm the priorities against the live site. Use the `ai-seo` skill for AI search (ChatGPT, Perplexity, AI Overviews). The `schema` and `programmatic-seo` skills it mentions are not installed.

Never invent facts, testimonials, titles or credentials: items marked **needs owner input** wait for the owner's material. Keep the look and the booking flow intact, and test as in the Vite 8 checklist (steps 2 to 4) before pushing.

Can be done without owner input (technical, no visual change):
1. **Footer on every page** with the Academia Moinhos Fitness address, WhatsApp and CREF. Today the home footer has only "© André Rediss" and Instagram, and the `/treinar` pages have none.
2. **Home service cards** ("Personal Training", "Muay Thai") link to `/treinar/personal` and `/treinar/muaythai`; today they link nowhere.
3. **`LocalBusiness` JSON-LD** in `__root.tsx`: full `PostalAddress` (R. São José, 102, Centro, Guaíba-RS, 92510-330), `geo` coordinates of the gym, `openingHoursSpecification` Monday to Friday afternoon/evening (keep it as broad as the FAQ; exact hours live in n8n).
4. Hero text "Brasil" → "Guaíba — RS" (check the owner agrees, it is visible copy).
5. Measure with PageSpeed Insights (mobile) and fix what it reports.

Needs owner input:
6. **Richer `/treinar/personal` and `/treinar/muaythai`**: how a class works, who it is for (beginners, women, weight loss, competition), the owner's experience in that modality, and a per-page FAQ (`<details>` + `FAQPage` JSON-LD, same pattern as the home `Faq`). Highest impact for "muay thai em Guaíba".
7. **Real photos** (teaching, gym, competitions) with descriptive alt text, served as WebP. The site has no photo of the owner today.
8. ~~**"Sobre André Rediss" page**~~ Done: `/sobre` (`src/routes/sobre.tsx`), built from `docs/sobre-andre-rediss.md`, linked from the home `Bio` ("Conheça minha trajetória"), in the sitemap, with `ProfilePage` JSON-LD and `hasCredential` on the `Person`. Add photos to it when the owner sends them (item 7).
9. **Student testimonials**, only with written permission (name, ideally photo). Do not mark them up as `Review`/`AggregateRating` schema: Google ignores self-serving reviews on a business's own site.
10. **Articles** answering common questions ("Muay Thai para mulheres em Guaíba", "Personal trainer vale a pena?", "Musculação ou Muay Thai para emagrecer?", "Quantos dias por semana treinar?"), written from the owner's experience, one every 2 to 3 weeks. Needs a new route (e.g. `/artigos`) and sitemap entries.
11. **Other cities**: mention Eldorado do Sul, Barra do Ribeiro or Porto Alegre only if the owner really serves them. No city doorway pages.
12. **Online coaching page** only if the owner sells it (targets "personal trainer online" nationwide).

## Small leftovers

- The unused n8n webhook `/webhook/interesse/turma-ishigeki` and its `interessados_turma_ct_ishigeki` Data Table still exist, and the table holds signups from the old CT Ishigeki page. Ask the owner before deactivating the workflow or moving those rows into `interessados_turma_muay_thai`; never delete the rows without approval.
- `npm run lint` reports 9 Prettier formatting errors in `vite.config.ts` (pre-existing, fixable with `npx eslint --fix vite.config.ts`). Fix them in a separate commit and confirm `npm run build` still passes.
