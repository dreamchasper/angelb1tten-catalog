# angelb1tten ✨

themed showcase & portfolio websites that feel like the old internet, in an iOS 6 style.
static site: plain HTML, CSS and JavaScript. no build step, no dependencies.

## files

```
index.html        home — lock screen + notifications, "sites i've made" slideshow
packages.html     my specialty (showcase, portfolio), also available, add-ons, 40% promo
portfolio.html    selected works on wooden shelves
process.html      notes pad with the 7 steps + faq
contact.html      messages + mail-style enquiry form (sends through FormSubmit)
css/style.css     shared styles: page dissolve transitions, show/hide helpers
js/main.js        clock, slideshow, "i'm a…" switch, faq, form sending
assets/           monitor frame + portfolio screenshots
```

each page also has a small `<style>` block in its own `<head>` for page-only bits (background colour, form fields).

## run it locally

open the folder in VS Code, then either

- install the **Live Server** extension → right-click `index.html` → *Open with Live Server*, or
- run `npx serve .` in the terminal and open the address it prints.

## put it on GitHub

```bash
git init
git add .
git commit -m "first version of angelb1tten site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## deploy on Vercel

1. vercel.com → **Add New… → Project** → import the repo.
2. framework preset: **Other**. leave build command and output directory empty.
3. **Deploy**. every push to `main` redeploys automatically.
4. own domain: project → **Settings → Domains**.

## contact form (FormSubmit) — one-time setup

enquiries are emailed to angelbitten304@gmail.com through [FormSubmit](https://formsubmit.co), free and with no account.

1. deploy the site, then send one test enquiry from the live contact page.
2. FormSubmit emails you an activation link → click **Activate Form**. enquiries arrive from then on.
3. optional: the activation email also gives you a random-string alias. put it in `FORM_ENDPOINT`
   near the bottom of `js/main.js` instead of the email, so your address isn't visible in the code.
4. check spam for the first few and mark them "not spam".

if sending ever fails, the form offers a pre-filled email or your X DM instead.

## editing tips

- **text and prices**: plain HTML in each page, so just search for the words and change them.
- **"i'm a…" switch on packages**: the text and best-fit for each choice are in the
  `who-data` JSON at the bottom of `packages.html`.
- **adding a site to the home slideshow**: add an `<img class="slide" …>` inside `#screen-link`
  (copy an existing one, opacity 0) *and* an entry in the `slides-data` JSON at the bottom of
  `index.html`, in the same order.
- **new screenshot**: 976 × 598 px (the monitor's screen shape), saved in `assets/`.
- **page transitions**: Chrome, Edge and Safari cross-fade pages with the View Transitions API
  (`@view-transition` in `css/style.css`); other browsers use the fade in `js/main.js`.
- **when the promo ends** (after 31 jan 2027): remove the promo notification in `index.html`, the red
  banner at the top of `packages.html`, and the bubble + "first order" row in `contact.html`.
