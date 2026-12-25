# Crop Guide public pages

The privacy policy and account-deletion page for the **Crop Guide** (ਫ਼ਸਲ ਗਾਈਡ) Android app, in English and Punjabi. Google Play requires both to be public.

It is a static site: plain HTML and one CSS file. No JavaScript, no build step, nothing loaded from other hosts.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | Landing page with links to the four pages |
| `privacy/index.html` | Privacy policy (English) |
| `pa/privacy/index.html` | Privacy policy (Punjabi) |
| `delete-account/index.html` | Delete your account (English) |
| `pa/delete-account/index.html` | Delete your account (Punjabi) |
| `404.html` | "Page not found", in both languages. Its styles are inside the file, because a relative stylesheet path does not work for a missing address in a sub-folder |
| `assets/site.css` | The stylesheet |
| `assets/icon.png` | App icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are (not needed on Cloudflare) |

## Before publishing

Missing facts are written as `[[...]]` and shown highlighted on the pages. Do not publish until every one is replaced. When you replace one, also remove the `<mark class="todo">` and `</mark>` around it.

| Placeholder | `privacy/index.html` | `pa/privacy/index.html` | `delete-account/index.html` | `pa/delete-account/index.html` | Total |
| --- | --- | --- | --- | --- | --- |
| `[[OPERATOR NAME]]` | 2 | 2 | 1 | 1 | 6 |
| `[[CONTACT EMAIL]]` | 2 | 2 | 3 | 3 | 10 |
| `[[POSTAL ADDRESS]]` | 2 | 2 | 0 | 0 | 4 |
| `[[SERVER LOCATION]]` | 1 | 1 | 0 | 0 | 2 |
| `[[EFFECTIVE DATE]]` | 1 | 1 | 0 | 0 | 2 |
| `[[BACKUP RETENTION — confirm]]` | 0 | 0 | 1 | 1 | 2 |

Checklist:

- [ ] Replace every placeholder above.
- [ ] **The email inside the button link.** On both delete-account pages, one of the three `[[CONTACT EMAIL]]` is inside `href="mailto:[[CONTACT EMAIL]]?subject=..."`. It is not highlighted on the page, so do not miss it. Then tap the button on a phone and check the address, subject and message.
- [ ] Confirm how long backups are really kept, and write that.
- [ ] Check that the facts on the pages still match the app and the server.
- [ ] Confirm with the backend that deleting an account really removes everything the delete page lists (fields, crops, records, photos on disk, questions, notifications) before promising it publicly.
- [ ] Have a native Punjabi reader check the Punjabi pages. The Punjabi text is machine-drafted.
- [ ] Have someone qualified read all the text. It is not legal advice.
- [ ] Search the folder for `[[` and confirm that only this README matches.

## Publish on Cloudflare Pages (recommended)

The domain is registered at Cloudflare, so this is the simplest way. The names of menus in the Cloudflare dashboard change over time: if a step below does not match what you see, follow Cloudflare's current documentation, which is the authority.

1. In the Cloudflare dashboard: **Workers & Pages → Create → Pages**.
2. Choose one:
   - **Connect to Git:** pick the GitHub repository that holds this folder. It may be private. Framework preset: none. Build command: empty. Build output directory: the repository root (`/`).
   - **Direct upload:** upload this folder. There is nothing to build. Upload a copy without the `.git` folder.
3. Deploy, and check the `*.pages.dev` address it gives you.
4. In the project, open **Custom domains** and add a subdomain such as `privacy.<domain>`. Cloudflare creates the DNS record and the certificate.

Two things to know:

- Every file you publish is public, including this README, even if the repository is private.
- Cloudflare can change pages as it serves them. Turn **Email Address Obfuscation** off for the domain (it rewrites email addresses and adds a script), and do not turn on Web Analytics for this site: the pages are meant to have no scripts and no trackers.

## Publish on GitHub Pages (alternative)

1. Create a **public** repository and push this folder to its `main` branch.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. Wait for the site address to appear on that page. It is usually `https://<user>.github.io/<repo-name>/`.

### Custom domain (optional)

1. Enter the domain under **Settings → Pages → Custom domain**. GitHub adds a `CNAME` file to the repository (pull it before your next push).
2. In Cloudflare DNS:
   - for a subdomain such as `privacy.<domain>`, add a `CNAME` record pointing to `<user>.github.io`;
   - for an apex domain, add the `A` / `AAAA` records that GitHub documents.
3. Set the record to **DNS only** (grey cloud) until GitHub has issued its certificate.
4. When GitHub has checked the domain, tick **Enforce HTTPS**.

Follow GitHub's current documentation ("Configuring a custom domain for your GitHub Pages site") for the exact DNS values.

## URLs for Play Console

Open both in a private browser window first.

- Privacy policy URL: `https://privacy.<domain>/privacy/`
- Account deletion URL: `https://privacy.<domain>/delete-account/`

If you publish on GitHub Pages without a custom domain, use your `github.io` address with the same `/privacy/` and `/delete-account/` endings.
