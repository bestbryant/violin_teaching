# Virtuistic Violin Teachers — website

The website for our violin teaching program. Plain HTML, CSS, and JavaScript —
no build tools, no installs. Open a file, edit it, save it.

**Full project plan and content checklist:** [PLAN.md](PLAN.md)

---

## Look at the site on your computer

Double-click `index.html`. It opens in your browser and everything works.

If you'd rather serve it properly (closer to how GitHub will), run this from
inside the project folder — it needs Python, which Macs already have:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

---

## Editing

### Things you'll change often
All in **`assets/js/config.js`** — email address, booking link, service area, and
all lesson prices. Everything there appears automatically on every page, so you
only change a price once.

### Page text
| To edit… | Open… |
|---|---|
| Home page | `index.html` |
| Bios, story, philosophy | `about.html` |
| Rates intro, booking, FAQ | `schedule.html` |
| Colours, fonts, spacing | `assets/css/styles.css` |

Anything still in `[SQUARE BRACKETS]` is a placeholder waiting for real
information. Search the project for `[` to find them all.

### Adding teacher photos
Put the image files in `assets/img/`, then in `about.html` replace the
placeholder block:

```html
<div class="bio__photo bio__photo--placeholder" aria-hidden="true"> ... </div>
```

with:

```html
<img class="bio__photo" src="assets/img/teacher-one.jpg" alt="Teacher's name">
```

Square images work best — they get cropped to a circle.

### Turning on the booking calendar
1. Google Calendar → **Create** → **Appointment schedule**
2. Set the lesson length and the hours you can teach
3. **Share** → copy the booking page link
4. Paste it into `bookingUrl` in `assets/js/config.js`

Until that's filled in, the schedule page shows an "email us to book" card
instead — so the page never looks broken.

---

## Publishing to GitHub Pages

First time only, from inside the project folder:

```bash
git init
git add .
git commit -m "Virtuistic Violin Teachers website"
git branch -M main
git remote add origin https://github.com/bestbryant/violin_teaching.git
git push -u origin main
```

Then in the repo on github.com: **Settings → Pages → Source: Deploy from a
branch → `main` / `(root)` → Save**.

About a minute later the site is live at
`https://bestbryant.github.io/violin_teaching/`.

**Every update after that:**

```bash
git add .
git commit -m "short note about what changed"
git push
```

Notes:
- The repository must be **public** for GitHub Pages on a free account.
- Keep `.nojekyll` in the root — it stops GitHub from trying to process our files.
- Internal links are relative on purpose, so the site works inside a subfolder.
  Don't change `about.html` to `/about.html`.

---

## Files

```
index.html          Home
about.html          About Us
schedule.html       Rates, booking calendar, FAQ
assets/css/         Stylesheet
assets/js/config.js Contact info, booking link, prices  ← edit this one
assets/js/main.js   Menu, FAQ, calendar embed, animations
assets/img/         Favicon and (soon) teacher photos
.nojekyll           Required by GitHub Pages
PLAN.md             Project plan and to-do list
```
