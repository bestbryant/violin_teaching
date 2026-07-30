# Virtuistic Violin Teachers — Website Plan

Living document. Update the checkboxes as things get done.

**Stack:** plain HTML + CSS + JavaScript. No build step, no npm, no framework.
**Why:** GitHub Pages serves static files directly. Nothing to compile means nothing
to break at deploy time, and anyone on the team can edit a page with a text editor.

**Live URL (once deployed):** `https://<github-username>.github.io/<repo-name>/`

---

## 1. What we're building

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Landing page. Who we are in one line, why us, call-to-action to book. |
| About Us | `about.html` | Teacher bios, our story, teaching philosophy, contact. |
| Schedule a Lesson | `schedule.html` | Rates, live booking calendar, FAQ. |

Room to grow later without restructuring: Resources / Practice Tips, Student
Performances, Testimonials. Add a new `.html` file and one `<a>` in the nav of each
page — that's the whole cost of a new page.

---

## 2. How booking works

GitHub Pages is **static hosting**. It serves files; it cannot run code or store data.
So bookings are handled by an external service embedded into our page.

**Chosen approach: Google Calendar appointment schedules.**

- Real-time availability — students only see slots that are actually open.
- Auto-confirms and drops the lesson straight onto our Google Calendar.
- Prevents double-booking automatically (the big win at 15 students across multiple teachers).
- Sends calendar invites and reminder emails to the parent without us doing anything.

Trade-off we accepted: the embedded booking widget carries Google's visual styling,
not ours. We frame it with our own design so the page still feels like our site.

**Setup steps (do this once, in Google Calendar):**

1. Go to [calendar.google.com](https://calendar.google.com) → **Create** → **Appointment schedule**.
2. Name it `Violin Lesson`. Set lesson length (e.g. 30 or 45 min) and buffer time between lessons.
3. Set **general availability** — the weekday afternoon/evening and weekend blocks we can teach.
4. Under booking form, add questions: *Student name*, *Student age*, *Years playing*,
   *In-person or remote?*, *Parent phone number*.
5. Click **Share** → copy the **booking page link**.
6. Paste that link into `assets/js/config.js` as `bookingUrl`. Save. Done.

Until step 6 is done, the schedule page shows a friendly "booking opens soon — email us"
fallback instead of a broken empty box. Nothing looks unfinished to a visitor.

> Note: appointment schedules are available on free personal Google accounts (one
> schedule per account) and on Google Workspace accounts (unlimited). One schedule is
> enough if we teach from a shared calendar. If each teacher wants their own schedule,
> we need either separate Google accounts or Workspace.

---

## 3. Design direction

Audience is **parents deciding** and **children who'll be excited by it**. Parents need
to trust us in about five seconds; kids need it to not feel like a tax form.

- **Palette:** deep plum/aubergine + warm violin-varnish amber on a soft cream ground.
  Pulled from the instrument itself — warm wood, dark scroll, aged varnish.
- **Type:** `Fraunces` (a warm serif) for headings — a little classical, a little musical.
  `Inter` for body text — plain, highly legible on phones.
- **Feel:** generous white space, soft shadows, rounded corners, calm motion.
  Sleek, not corporate. Warm, not childish.
- **Mobile first.** Most parents will open this on a phone from a text message.
- **Accessible:** semantic HTML, real focus outlines, `aria` on the menu and FAQ,
  AA contrast, and all animation disabled under `prefers-reduced-motion`.

---

## 4. File layout

```
violinprojectthingy/
├── index.html            Home
├── about.html            About Us
├── schedule.html         Rates + booking + FAQ
├── assets/
│   ├── css/styles.css    All styling (one file, commented by section)
│   ├── js/config.js      ← EDIT THIS. Name, email, booking link, rates.
│   ├── js/main.js        Nav toggle, FAQ accordion, config injection
│   └── img/favicon.svg   Violin f-hole mark
├── .nojekyll             Tells GitHub Pages not to run Jekyll on our files
├── README.md             Deploy + edit instructions for the team
└── PLAN.md               This file
```

Everything a non-coder needs to change lives in **`assets/js/config.js`** — email
address, booking link, and prices are read from there and written into all three pages
at load. Change a price in one place, it updates everywhere.

---

## 5. Build steps

- [x] Confirm approach with the team (booking method, program name, page list)
- [x] Write this plan
- [x] `config.js` — single source of truth for contact info, booking link, rates
- [x] `styles.css` — design system (colors, type scale, buttons, cards, nav, footer)
- [x] `index.html` — hero, value props, how-it-works, closing call-to-action
- [x] `about.html` — our story, teacher bios, philosophy, contact block
- [x] `schedule.html` — rate cards, Google Calendar embed + fallback, FAQ accordion
- [x] `main.js` — mobile nav, FAQ accordion, booking embed loader
- [x] Favicon + `.nojekyll` + `README.md`
- [ ] **Fill in the real content** (see section 6)
- [ ] Test on a phone, and click every link
- [ ] Deploy to GitHub Pages (section 7)

---

## 6. Content to fill in — the only homework left

Search the project for `[` to find every placeholder. They're all in square brackets.

**In `assets/js/config.js`:**
- [ ] `email` — the real contact address parents will write to
- [ ] `bookingUrl` — the Google Calendar booking link from section 2
- [ ] `rates` — real per-lesson and package prices

**In `about.html`:**
- [ ] Both teacher names, and swap `[TEACHER ONE]` / `[TEACHER TWO]` throughout
- [ ] Years playing, current orchestra(s), named competitions and placements
- [ ] Teacher photos → drop into `assets/img/` and point the `<img src>` at them.
      Shoot both photos the same way (same background, same framing) — mismatched
      headshots are the fastest way to look amateur.
- [ ] The one-paragraph "why we started this" story
- [ ] Service area — which town/region "local" means

**In `schedule.html`:**
- [ ] Confirm the FAQ answers match our actual policies, especially cancellation
- [ ] Confirm what a parent needs for a remote lesson

**Sitewide:**
- [ ] Decide whether to list a phone number (an email-only footer is fine, and safer
      for high schoolers publishing a public site)

---

## 7. Deploying to GitHub Pages

Run from inside the project folder:

```bash
git init
git add .
git commit -m "Virtuistic Violin Teachers website"
git branch -M main
```

Then create an empty repo on github.com (no README, no .gitignore), and:

```bash
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

Turn on Pages: repo → **Settings** → **Pages** → Source: **Deploy from a branch** →
Branch `main`, folder `/ (root)` → **Save**. Give it 1–2 minutes, then load
`https://<username>.github.io/<repo-name>/`.

**To update the site afterwards:** edit files, then

```bash
git add .
git commit -m "what changed"
git push
```

The live site updates about a minute later.

**Gotchas:**
- The repo must be **public** for Pages on a free account.
- All internal links are relative (`about.html`, not `/about.html`) so the site works
  correctly in a project subfolder. Keep it that way.
- `.nojekyll` must stay in the repo root.

---

## 8. Ideas for later

- Testimonials from first students' parents — highest-value addition once we have them
- Student performance clips (embedded video) — strong proof for prospective parents
- A short practice-tips page — gives parents a reason to come back to the site
- A simple studio-policy PDF to hand new families
- Custom domain (~$12/yr) if we outgrow the `github.io` URL
