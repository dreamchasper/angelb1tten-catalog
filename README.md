# angelb1tten

Nostalgic, 2000s-inspired web design services — static site in plain HTML, CSS and JS.

## Files

```
index.html        home (monitor slideshow, packages/news tabs, who it's for)
packages.html     packages, prices, add-ons, 40% first-order promo
portfolio.html    selected work
process.html      7-step process + FAQ
contact.html      enquiry form (opens the visitor's email app) + X / email
css/style.css     shared styles, page dissolve transitions, mobile fixes
js/main.js        slideshow, tabs, FAQ accordion, form chips + send
assets/           monitor image and portfolio screenshots
```

No build step and no dependencies.

## Run it locally

Open the folder in VS Code and either:

- install the **Live Server** extension → right-click `index.html` → *Open with Live Server*, or
- run `npx serve .` (or `python3 -m http.server`) in the terminal and open the address it prints.

## Put it on GitHub

```bash
git init
git add .
git commit -m "First version of angelb1tten site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Deploy on Vercel

1. vercel.com → **Add New… → Project** → import the GitHub repo.
2. Framework preset: **Other**. Leave build command and output directory empty.
3. **Deploy.** Every push to `main` redeploys automatically.
4. Own domain: Project → **Settings → Domains**.

## Editing tips

- **Text and prices** are plain HTML in each page — search for the words and change them.
- **Slideshow sites** (home): add an `<img class="slide">` inside `#screen-link` *and* an entry in the
  `slides-data` JSON at the bottom of `index.html`, in the same order.
- **New portfolio screenshot:** 976 × 598 px (the monitor's screen shape), saved in `assets/`.
- **Page transitions:** Chrome, Edge and Safari cross-fade pages with the View Transitions API
  (`@view-transition` in `style.css`); other browsers use the fade in `main.js`.
- **Promo end date:** the 40% offer runs until 31 Jan 2027 — remove the green top strip text,
  the banner in `packages.html`, the PROMO news item and the contact card when it ends.
- **Contact form:** sent through [FormSubmit](https://formsubmit.co) to angelbitten304@gmail.com
  (setup in `js/main.js`, see `FORM_ENDPOINT`).
  1. Deploy the site, then send yourself one test enquiry from the live contact page.
  2. FormSubmit emails you an activation link: click **Activate Form**. Enquiries arrive from then on.
  3. Optional: the activation email gives you a random-string alias — replace the email in
     `FORM_ENDPOINT` with it so your address isn't visible in the code.
  If a send ever fails, the form offers a pre-filled email or your X DM instead.
  Check your spam folder for the first few enquiries and mark them "not spam".
