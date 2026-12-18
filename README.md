# Samatva Private Limited — Website

Static, dependency-free website for **Samatva Private Limited**, a medical healthtech company building a wearable armband to measure stress and depression.
Plain HTML, CSS and JavaScript. There is no build step.

## Structure

```
samatva-website/
├── index.html            Main one-page site (hero, problem, product, technology, quote, team, contact)
├── privacy.html          Privacy Policy
├── terms.html            Terms of Use
├── 404.html              Not-found page
├── robots.txt            Search engine rules
├── sitemap.xml           Sitemap (3 URLs)
├── site.webmanifest      PWA / home-screen metadata
├── .nojekyll             Lets GitHub Pages serve files as-is
└── assets/
    ├── css/styles.css    All styles (design tokens are at the top, in :root)
    ├── js/main.js        Menu, scroll reveal, active nav, back-to-top, contact form
    └── img/              Logos, favicons, app icons, social share image (og-image.png)
```

## Run locally

```bash
cd samatva-website
python3 -m http.server 8000
# open http://localhost:8000
```

You can also just open `index.html` in a browser. Only `404.html` needs a server, because it uses root-absolute paths.

## Deploy

- **GitHub Pages:** push to a repo, then Settings → Pages → deploy from branch `main`, folder `/ (root)`.
- **Netlify / Vercel / Cloudflare Pages:** import the repo. Framework: none. Build command: none. Output directory: `/`.
- **Custom domain:** point `www.get-samatva.com` at the host and enable HTTPS.

## Before going live

1. **Domain.** The canonical, Open Graph and sitemap URLs assume `https://www.get-samatva.com/`. Search-and-replace it if the live domain differs.
2. **Contact form.** By default it opens the visitor's email app addressed to `contact@get-samatva.com`. To send in the background, create a form on [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) and paste the endpoint into `FORM_ENDPOINT` at the top of `assets/js/main.js`.
3. **Legal pages.** `privacy.html` and `terms.html` are sensible starting drafts. Have a lawyer review them before launch.
4. **DPIIT.** Once recognition is granted, add the certificate number to the footer or contact section. Nothing on the site claims recognition yet.
5. **Team photos.** Cards use initials. Replace the `.av` circle in `index.html` with a photo if you like.

## Brand tokens

| Token | Value |
| --- | --- |
| Navy | `#070D63` |
| Blue | `#0A68DB` |
| Sky accent | `#4FA3FF` |
| Background ink | `#03052B` |
| Typeface | Montserrat (Google Fonts) |

## Content notes

- The armband is described as **under development and not yet a certified medical device**. Keep that wording until certification exists.
- Contact: contact@get-samatva.com · +91 78598-36766
- Registered office: Jamnagar, Gujarat · R&D unit: Surat, Gujarat · Currently incubated at MediValley Incubation Council, AMTZ Campus, Andhra Pradesh.

© Samatva Private Limited. All rights reserved.
