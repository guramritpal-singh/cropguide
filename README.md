# Crop Guide website

The public website of the **Crop Guide** (ਫ਼ਸਲ ਗਾਈਡ) Android app, with its privacy policy and account-deletion pages in English and Punjabi. Google Play requires the last two to be public.

The website is one scrolling page, a React app built with Vite, in Punjabi (the default) and English. The privacy and account-deletion pages are plain HTML and one CSS file: they are copied as they are into the build and need no JavaScript. Nothing is loaded from other hosts.

## Run it

Needs Node 20.19 or newer (or 22.12 or newer).

```sh
npm install
npm run dev       # work on it
npm run build     # makes the site in dist/
npm run preview   # look at the built site
```

## Where the content lives

| Path | What it is |
| --- | --- |
| `src/data/content/pa.js`, `en.js` | All the words of the website, Punjabi and English |
| `src/data/business.js` | Details that are the same in both languages, including `playUrl` |
| `src/language.jsx` | Picks the language: `?lang=pa` or `?lang=en`, then the visitor’s last choice, then Punjabi |
| `src/sections/` | The one page, top to bottom: Hero, Features, How it works, About, Contact |
| `src/components/` | Header, footer and the smaller pieces |
| `src/hooks/useSections.js` | Marks the section in view in the header, and turns old `#/...` addresses into anchors |
| `src/styles.css` | Styles of the website |
| `public/privacy/`, `public/pa/privacy/` | Privacy policy (English, Punjabi) |
| `public/delete-account/`, `public/pa/delete-account/` | Delete your account (English, Punjabi) |
| `public/assets/site.css` | Stylesheet of those four pages |
| `public/assets/icon.png` | App icon, used everywhere |
| `public/404.html` | "Page not found", in both languages, with its styles inside |
| `public/.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `index.html` | Title, description, and the text shown without JavaScript |

The colours are written in both `src/styles.css` and `public/assets/site.css`; change both.

**Screenshots:** `public/screens/` holds one picture per screen and language, `pa-<name>.webp` and `en-<name>.webp` (540 x 1114, status bar cropped off), with the names listed in `business.js`. Replace a file to update a picture, and keep its alt text in the two content files true. A screenshot must not show a real farmer's details: the page says they come from a demo account.

**Google Play:** when the app is published, set `playUrl` in `business.js`. Until then the site says "Coming to Google Play". Also change the sentence in the About section that says the app is not yet on Google Play (`about.status` in both content files).

**Languages:** change a sentence in both `pa.js` and `en.js`. `npm run check` (also part of `npm run build`) fails if the two do not have the same keys, or if the title, description and no-JavaScript text in `index.html` no longer match them.

## Before publishing

Missing facts are written as `[[...]]` and shown highlighted. Do not publish until every one is replaced. On the four static pages, also remove the `<mark class="todo">` and `</mark>` around each one you replace; the website does that by itself.

| Placeholder | `business.js` | `public/privacy/` | `public/pa/privacy/` | `public/delete-account/` | `public/pa/delete-account/` | Total |
| --- | --- | --- | --- | --- | --- | --- |
| `[[CONTACT EMAIL]]` | 1 | 2 | 2 | 3 | 3 | 11 |
| `[[POSTAL ADDRESS]]` | 1 | 2 | 2 | 0 | 0 | 5 |
| `[[SERVER LOCATION]]` | 0 | 1 | 1 | 0 | 0 | 2 |
| `[[EFFECTIVE DATE]]` | 0 | 1 | 1 | 0 | 0 | 2 |
| `[[BACKUP RETENTION — confirm]]` | 0 | 0 | 0 | 1 | 1 | 2 |

The paths in the header row mean the `index.html` in that folder, and `business.js` is `src/data/business.js`.

Checklist:

- [ ] Replace every placeholder above.
- [ ] Punjabi site text is machine-drafted and needs a native reader (`src/data/content/pa.js`, and the same words in `index.html`).
- [ ] **The email inside the button link.** On both delete-account pages, one of the three `[[CONTACT EMAIL]]` is inside `href="mailto:[[CONTACT EMAIL]]?subject=..."`. It is not highlighted on the page, so do not miss it. Then tap the button on a phone and check the address, subject and message. Tap "Email us" in the website's Contact section too.
- [ ] The operator name should match the developer name shown on the Google Play listing, or the listing should make the link clear.
- [ ] Confirm how long backups are really kept, and write that.
- [ ] Confirm what the privacy pages say about retention: account, farm data, records and questions are kept until the account is deleted, and it is deleted within 30 days of a request. Check also what the server really does when a farmer deletes a crop in the app.
- [ ] Check that the facts on the pages and the website still match the app and the server. Phone notifications, for one, have not yet been tried with a real Firebase project.
- [ ] Confirm with the backend that deleting an account really removes everything the delete page lists (fields, crops, records, photos on disk, questions, notifications) before promising it publicly.
- [ ] The About section says the crop dates are a draft not yet checked by PAU. Change that only when PAU has checked them. Do not use PAU's name or logo to suggest approval.
- [ ] Have a native Punjabi reader check the Punjabi pages. The Punjabi text is machine-drafted.
- [ ] Have someone qualified read all the text. It is not legal advice.
- [ ] Run `npm run build`, then search `src/` and `public/` for `[[`. The only matches left should be the code that detects a placeholder (`src/components/Fill.jsx`) and the comment about it in `business.js`.

## Publish on Cloudflare Pages (recommended)

The domain is registered at Cloudflare, so this is the simplest way. The names of menus in the Cloudflare dashboard change over time: if a step below does not match what you see, follow Cloudflare's current documentation, which is the authority.

1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages**.
2. Choose one:
   - **Connect to Git:** pick the GitHub repository that holds this folder. It may be private. Build command: `npm run build`. Build output directory: `dist`. If the build fails on the Node version, add the environment variable `NODE_VERSION` = `22`.
   - **Direct upload:** run `npm run build` and upload the `dist` folder.
3. Deploy, and check the `*.pages.dev` address it gives you.
4. In the project, open **Custom domains** and add your domain. Cloudflare creates the DNS record and the certificate.

Two things to know:

- Everything in `dist` is public.
- Cloudflare can change pages as it serves them. Turn **Email Address Obfuscation** off for the domain (it rewrites email addresses and adds a script), and do not turn on Web Analytics for this site: the pages are meant to have no trackers, and the privacy and deletion pages no scripts.

## Publish on GitHub Pages (alternative)

Nothing publishes by itself: there is no workflow in this repository.

1. Create a **public** repository and run `npm run build`.
2. Push the **contents** of `dist` (including `.nojekyll`) to a branch named `gh-pages`.
3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `gh-pages`, folder `/ (root)`. Save.
4. The address is usually `https://<user>.github.io/<repo-name>/`.

### Custom domain (optional)

1. Add a file `public/CNAME` containing only the domain, so that each build keeps it, and enter the same domain under **Settings → Pages → Custom domain**.
2. In Cloudflare DNS:
   - for a subdomain, add a `CNAME` record pointing to `<user>.github.io`;
   - for an apex domain, add the `A` / `AAAA` records that GitHub documents.
3. Set the record to **DNS only** (grey cloud) until GitHub has issued its certificate.
4. When GitHub has checked the domain, tick **Enforce HTTPS**.

Follow GitHub's current documentation ("Configuring a custom domain for your GitHub Pages site") for the exact DNS values.

## URLs for Play Console

Open each in a private browser window first.

- Privacy policy: `https://<domain>/privacy/`
- Account deletion: `https://<domain>/delete-account/`
- Website: `https://<domain>/`

If you publish on GitHub Pages without a custom domain, use your `github.io` address with the same endings.
