# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

The public website for **Virtuistic Violin Teachers** — a violin teaching program
run by two high school students (10+ years playing each, orchestra and competition
experience) teaching children, local and remote, capped at **15 students**.

Audience is **parents deciding whether to sign their child up**, and secondarily the
children themselves. Parents need to trust the site in about five seconds. Every
content and design decision serves that.

Repo: `github.com/bestbryant/violin_teaching` · Deploys to GitHub Pages.

## Stack — and why

Plain HTML + CSS + vanilla JavaScript. **No build step, no npm, no framework.**

This is deliberate, not a shortcut. Node isn't installed on this machine, GitHub
Pages serves static files directly, and the site owners are not developers — they
need to be able to open a file and edit text. Do not introduce a bundler, a
framework, a CSS preprocessor, or a package.json without being asked.

## Layout

```
index.html            Home — hero, why-us, how-it-works, what they learn, CTA
about.html            Story, two teacher bios, philosophy, parent expectations
schedule.html         Rates, booking calendar, what to prepare, FAQ
assets/css/styles.css All styling. One file, numbered sections in a header comment.
assets/js/config.js   Name, email, service area, booking URL, prices  ← edit target
assets/js/main.js     Nav, FAQ accordion, rate cards, booking embed, reveal-on-scroll
assets/img/           favicon.svg, and teacher photos once they exist
.nojekyll             Required — stops GitHub Pages running Jekyll on our files
PLAN.md               Roadmap, booking setup steps, outstanding content checklist
README.md             Plain-English edit + deploy guide written for the site owners
```

## Conventions that matter

**Content that repeats lives in `config.js`, never in the pages.** Program name,
email, service area, and all prices are injected at load via `data-site="key"`
attributes and `data-site-link="email"`. Rate cards on the schedule page are
*generated* from `SITE.rates` into `[data-rates]` — don't hand-write rate markup
in HTML.

**Links are relative** (`about.html`, never `/about.html`). The site may live in a
project subpath on GitHub Pages; absolute paths break it.

**The header and footer are duplicated across all three pages.** That's the accepted
cost of having no build step. Change one, change all three — and keep
`aria-current="page"` pointing at the right nav item on each.

**CSS naming is BEM-ish**: `.block`, `.block__element`, `.block--modifier`. Design
tokens are CSS custom properties at the top of `styles.css` — change a colour there,
not inline. Palette is plum/aubergine + violin-varnish amber on cream, taken from the
instrument.

**Accessibility is not optional here.** Semantic HTML, a real visible `:focus-visible`
ring, `aria-expanded` on the nav toggle and FAQ buttons, a skip link, and every
animation disabled under `prefers-reduced-motion`. Keep all of it.

**Scroll animations degrade safely.** `<html class="no-js">` plus a `.no-js .reveal`
rule means the page is fully visible if JavaScript never runs. Don't remove the
`no-js` class from the HTML.

## Booking

GitHub Pages is static and cannot store bookings. Booking is an embedded **Google
Calendar appointment schedule**.

`main.js` embeds the calendar **only if `SITE.bookingUrl` is non-empty**. While it's
empty, the "email us to book" fallback card already in `schedule.html` stays visible.
This is intended behaviour — never "fix" the empty calendar by deleting the fallback.

Free personal Google accounts allow one appointment schedule; Workspace allows many.

## Writing content for this site

Existing copy is specific and plain-spoken — it names real things (bow hold, 24 hours'
notice, fractional violin sizes) and avoids marketing filler. Match that register.

Unknown facts are written as `[BRACKETED PLACEHOLDERS]` in caps. Never invent a
credential, competition result, orchestra, price, or policy — bracket it instead.
Searching the project for `[` finds everything outstanding.

## Checking work

No test suite. Node isn't available. To verify changes:

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

JavaScript can be syntax-checked without Node using macOS's built-in JavaScriptCore:

```bash
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -e 'load("assets/js/config.js")'
```

Worth re-checking after edits: internal links and `#anchors` resolve, `aria-controls`
ids exist, nav `aria-current` is correct on each page, and the layout holds at phone
width.

## Deploying

`git push` to `main`; GitHub Pages serves from `main` / root. Live about a minute later.
Repo must stay **public** for Pages on a free account.

Auth is HTTPS with a Personal Access Token (no SSH key, no `gh` CLI on this machine).

## Current state

Site is built and validated. Outstanding work is **content, not code** — teacher names,
bios, orchestras, competitions, real email address, service area, headshots, the
booking URL, and confirming the FAQ policies. The live checklist is in
[PLAN.md](PLAN.md) section 6.
