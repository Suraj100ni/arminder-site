# Arminder — personal website

A true multi-file personal website for Arminder, IT and Operations Head
for SpotX and Spotlight (parent company Skuka). No other brand appears
on this site.

## Pages — each is its own HTML file

| URL (after publishing) | File |
|---|---|
| `/` | `index.html` |
| `/about/` | `about/index.html` |
| `/work/` | `work/index.html` |
| `/contact/` | `contact/index.html` |
| `/support/` | `support/index.html` |
| `/privacy-policy/` | `privacy-policy/index.html` |
| `/terms-of-service/` | `terms-of-service/index.html` |
| `/cancellation-policy/` | `cancellation-policy/index.html` |

Plus `404.html`, shared `assets/css/style.css`, `assets/js/main.js`
(nav, contact form), `assets/js/hero.js` (the Three.js wall of
screens on the home page, right-hand side only) and
`assets/js/three.min.js` (Three.js r152, vendored locally, MIT).

There is no single-page routing, no hash routing (`#/...`), and no
hidden section standing in for a page. Every link is a real relative
link (for example `contact/` from the home page, `../contact/` from a
subpage), so the site works under any GitHub Pages base path — a user
site (`arminder-it.github.io`) or a project site
(`arminder-it.github.io/<repo>/`).

## Design

- Warm paper background, near-black ink text, brick-red and teal
  accents. Solid colours only — no gradients.
- Editorial serif headlines (Fraunces, with Georgia as fallback) and
  Inter/system sans for body text.
- Home hero: a Three.js wall of screens on the right only, reacting
  to mouse movement, with a click pulse. Three.js is vendored
  locally as `assets/js/three.min.js` (r152, MIT), so the hero does
  not depend on a CDN; if WebGL is unavailable (or reduced motion
  is set), a static CSS wall of screens is shown instead and the
  page still reads perfectly.
- Phone-first, sticky dark header, mobile menu, skip link.

## Contact

The contact form has no server (GitHub Pages is static hosting), so
a valid form opens the visitor's own email app addressed to
`operations@itssorted.com`, with the message already filled in.
Nothing entered on the site is stored on the site.

## TO CONFIRM before publishing — do not skip these

1. **Contact email.** The site uses `operations@itssorted.com`,
   the operations inbox already on record. Confirm this is the
   address to publish, or supply a different personal email and
   replace it in every page (search for `operations@itssorted.com`).
2. **Policy pages are drafts.** Privacy Policy, Terms of Service
   and Cancellation Policy each carry a visible "Draft — please
   review before publishing" note. They are written for a personal
   site with no accounts, payments or subscriptions. Confirm the
   items in `[brackets]` on each page before publishing:
   - legal name / entity name, if different from "Arminder";
   - postal address (not currently published anywhere on the site);
   - governing law and jurisdiction (Terms, section 8);
   - standard cancellation / refund terms for agreed work, if wanted
     (Cancellation Policy, sections 3–4).
3. **No invented details.** The site deliberately contains no years
   of experience, client names, testimonials, statistics, phone
   number, address or prices. Add any of those only if you can
   point at the source for them.
4. **Repo name.** Choose one of the two options in the deploy steps
   below. A user site (`arminder-it.github.io`) gives the shortest
   URLs; a project site keeps this separate from your SpotX landing
   page repo.

## Deploy to GitHub Pages (Arminder's steps — free)

Nothing here has been committed, pushed or published by the agent.
Do these steps yourself, signed in as `arminder-it`:

1. On GitHub, create a new repository.
   - **Option A — user site (shortest URLs):** name it exactly
     `arminder-it.github.io`. If that repo already exists for the
     SpotX landing page, do NOT reuse it — use Option B instead.
   - **Option B — project site (recommended if the user site is
     taken):** name it `arminder-site` (or any name you like).
     The site will live at
     `https://arminder-it.github.io/arminder-site/` and the pages
     at `.../arminder-site/about/`, `.../arminder-site/contact/`,
     and so on. The relative links in this site already handle
     that base path.
   - Leave the repo public (GitHub Pages on a free account needs
     a public repo). Do not add a README, .gitignore or licence
     from GitHub's setup screen — upload the files below instead.
2. Upload the contents of this folder (`index.html`, `404.html`,
   `about/`, `work/`, `contact/`, `support/`, `privacy-policy/`,
   `terms-of-service/`, `cancellation-policy/`, `assets/`) to the
   root of the new repository — drag-and-drop on the GitHub website
   works, or use GitHub Desktop. Do not put them inside an extra
   subfolder.
3. In the repo, go to **Settings → Pages**.
   - Under "Build and deployment", set **Source** to
     **Deploy from a branch**.
   - Set **Branch** to `main` and the folder to `/ (root)`, then
     **Save**.
4. Wait a minute or two, then open the Pages URL GitHub shows.
   Check every page directly:
   `/`, `/about/`, `/work/`, `/contact/`, `/support/`,
   `/privacy-policy/`, `/terms-of-service/`,
   `/cancellation-policy/` — each must load its own page, with its
   own heading, not the home page again.
5. If you use the site's URLs anywhere (for example a business
   profile asking for a privacy policy, terms, support and
   cancellation-policy URL), use the full published URLs from
   step 4 — and only after the "TO CONFIRM" items above are done.

## Test locally (before publishing)

From inside this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` and visit each URL in the
table above. Each must return its own page.

## Verification done on this build (11 December 2026)

- All eight pages fetched over local HTTP — each returned its own
  distinct document (own title, own h1, own body). See the build
  report for the per-URL results.
- Grep for the other agency's name (any case) across the whole
  site: 0 matches. Grep for `#/` links: 0 matches.
- Headless-browser console check: every page rendered in headless
  Chrome with its own h1 and no page JavaScript errors (only
  Chrome's own SODA component-updater noise in the browser log,
  unrelated to the site). The live 3D wall rendered in headless
  Chrome from the vendored Three.js file; the static fallback wall
  was also screenshot-checked at desktop and phone widths.
- Not run / not yet proven: the live site on GitHub Pages itself
  (no repo was created, nothing was published — that is Arminder's
  step in the deploy section above), and the contact form's mailto
  flow on a real phone/email app (verified by code inspection
  only, not by a live send).
