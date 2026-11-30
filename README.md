# Young Timbers

The youngtimbers.co.za site, rebuilt as a React application.

The design is unchanged. `src/index.css` opens with the original stylesheet exactly as it
was — same tokens, same layout, same type scale, same breakpoints, and everything added
for this build sits below a marked divider near the end of the file. Copy and footer are carried over as they were.

What is new: the wordmark is now an image, the capabilities line runs as a ticker, there is
a motion layer, and the site now has separate Work and project pages.

## Stack

Vite 5, React 18, Framer Motion 11, Tailwind 3.

Tailwind is wired up and its config mirrors the brand tokens, but the site is still driven
by the hand-written CSS. Utilities are there if you want them for anything new.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # serve the built output
```

## Deploying

`netlify.toml` is set up for Netlify: `npm run build`, publish `dist`, with a catch-all
redirect to `index.html`. Point Netlify at the repository and it needs no further
configuration.

## Pages and routes

| Route | Page |
|---|---|
| `/` | Home: hero, capabilities, about, process, services, selected work, FAQ, founder, contact |
| `/work` | Work: independent ventures and client work, grouped |
| `/work/restart` | RESTART project page (a short showcase) |
| `/work/beauven` | Beauven project page (client work: thinking, identity, brand guide, screens and a website video) |
| anything else | Not found page |

The navigation is Home, About, Capabilities, Work and Contact. About, Capabilities and
Contact are sections of the home page and scroll there from any page. Routing is a small
History API router in `src/lib/router.jsx` (back button, scroll reset, focus moved to the
main area after each navigation). `netlify.toml` serves `index.html` for every path so
direct links work.

## Portfolio standard for independent ventures

The portfolio shows what we can build. It does not document how our products work.
Every venture page follows the same rule.

Show: name, slogan, a short description, the human problem, our philosophy at a high level,
two or three carefully chosen screens, our role, current status and the original visual identity.

Never publish: workflows, full feature lists, product rules, technology stack or architecture,
data handling, engineering decisions, test figures, unreleased features, roadmaps, navigation
maps or user journeys. Check screenshots too, since labels inside an image are public text.

Withheld material is removed from this repository and from `public/`, not hidden with CSS or
scripts. Keep full product documentation, extra screenshots and technical notes in the private
internal documentation, never in this repo.

## Client work: Beauven

`/work/beauven` is a client project page. It explains our design thinking, shows the identity, links
the delivered brand guide (`public/work/beauven/Beauven-Brand-Identity-Guide.pdf`), shows selected
screens and plays a silent recording of the pre-launch website. The Beauven store opens on
28 February 2027, so the screens and video show the pre-launch build. Replace them after launch if
the site changes. The page keeps to design rationale: no stack, no architecture, no internal detail.

## Adding a project

1. Add an entry to `src/content/projects.js` (`kind` is `venture` or `client`). It appears on
   the Work page automatically, in the right group. Groups with no projects are not shown.
2. Add two or three screenshots to `public/work/<slug>/`, following the standard above.
3. If it has its own page, build the page component in `src/pages/`, set `page: true` on the
   entry, and register it in `PROJECT_PAGES` in `src/App.jsx` and in `build/render-pages.jsx`.

## Structure

```
index.html              Vite entry, meta and font loading
netlify.toml            build command, publish dir, SPA redirect
public/                 copied to the site root at build time
  work/restart/         the RESTART screens and short silent video used publicly
  work/beauven/         the Beauven screens, guide spreads, walkthrough video and brand guide PDF
src/
  main.jsx              mounts the app
  App.jsx               routes and home page section order
  index.css             the original stylesheet + the interaction layer + page styles
  content/projects.js   project registry (Work page and homepage selection)
  lib/router.jsx        router, Link, in-page jump button
  lib/motion.js         easing curves and shared variants
  components/           Header, Hero, Capabilities, Intro, Process, Services,
                        SelectedWork, Faq, Founder, Contact, ContactForm, Footer
  pages/                WorkPage, RestartPage, BeauvenPage, NotFound
build/                  generates the standalone preview
docs/
  preview.html          single self-contained file, opens without a build step
```

Assets live in `public/`, so they are referenced by URL (`/young-timbers-logo.png`) rather
than imported.

## The preview file

`docs/preview.html` is the whole site in one file, with all pages and screenshots embedded.
Because it opens from the file system, it uses hash routes (`#/work`, `#/work/restart`).
The Work, RESTART and Not found markup is rendered from the same React components as the
site, so those pages cannot drift. The home page and header live in
`build/preview.template.html` and still need matching edits when copy changes there.
Rebuild after changes:

```bash
npm run build:preview
```

## The contact form

Enquiries go to a Google Apps Script web app, which writes them into a Google Sheet.

| | |
|---|---|
| Method | `POST` |
| Mode | `no-cors` |
| Content type | `text/plain;charset=utf-8` |
| Body | `{ name, email, projectType, message }` |
| Timeout | 15s, via `AbortController` |

The endpoint is the `ENDPOINT` constant at the top of
`src/components/ContactForm.jsx`, and the same value in `build/build-preview.mjs`. Change
it in both if the script is ever redeployed.

Because the request is opaque under `no-cors`, a resolved fetch is treated as delivered and
a rejected one as a genuine failure. On failure the visitor is pointed at
`info@youngtimbers.co.za` and nothing they typed is lost.

The form also carries a native `action` and `method`, so an enquiry still reaches the same
endpoint if JavaScript never runs.

A hidden `company` field acts as a spam trap. If it is filled in, the enquiry is dropped
silently and the sender sees the normal confirmation.

## Motion

One easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`) and one set of durations, in
`src/lib/motion.js`.

- **On arrival** — the headline sets word by word, then the paragraph, meta line and button.
- **On scroll** — Services and Contact settle 8px into place; a hairline under the header
  tracks reading position.
- **On action** — accordion rows open on a measured height, buttons fill from the base, nav
  links draw an underline, the copy control confirms in place.
- **Always** — the capabilities ticker, paused while the pointer is over it.

Every one of these has a reduced-motion path. With the system preference set, the ticker
becomes a scrollable row, entrances resolve immediately, the progress hairline is removed
and smooth scrolling is off.

## Accessibility

Kept from the original build: skip link, visible focus, 44px touch targets, the WAI-ARIA
accordion keyboard pattern, labelled form fields with errors tied to their inputs, and the
carousel roles that attach and detach with the breakpoint rather than sitting on the markup
permanently.

---

`docs/Young-Timbers-Design-Overview.pdf` covers the design system, the motion inventory,
the lead-capture pipeline and the build in more detail.

## Positioning (November 2026)

The copy presents Young Timbers as an independent digital product studio that designs, builds and
launches digital products, for clients (Studio) and through its own ventures (Ventures). The homepage
runs: hero, capabilities ticker, Intro (who we are), Process (From idea to impact, four
stages), Our capabilities (four areas), FAQ, Founder, Contact. The new rows reuse the
existing tokens, type scale and grid; their styles sit at the end of `src/index.css` under
"REPOSITIONING ADDITIONS".
