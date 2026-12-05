# IBG Studios website

*Play, crafted with care.*

The studio site for **ibgstudios.tech**: homepage, one page per game, press kit, support and one privacy policy per game. It is a static site built with [Eleventy](https://www.11ty.dev/) and hosted free on GitHub Pages.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
npm start          # opens a live preview at http://localhost:8080
npm run build      # writes the finished site to _site/
```

## Where things are

| What | Where |
|---|---|
| Games list (names, status, Play links, trailers, art) | `src/_data/games.json` |
| Studio details (domain, email, Brevo form, Play developer page) | `src/_data/site.json` |
| Homepage | `src/index.njk` |
| Game page template, `/games/<slug>/` | `src/games/game.njk` |
| Privacy policy per game, `/privacy/<slug>/` | `src/privacy/game.njk` + `src/_includes/privacy-game.njk` |
| Website + mailing list privacy, `/privacy/` | `src/privacy/index.njk` |
| Press kit, support | `src/press-kit/`, `src/support/` |
| Colours and fonts (brand kit, do not edit here) | `src/assets/css/design-tokens.css` |
| Site styles | `src/assets/css/site.css` |
| Files served at the site root | `root/` (`app-ads.txt`, `CNAME`, `robots.txt`) |

## Add or update a game

Edit its entry in `src/_data/games.json`:

- `"show": true` puts it on the site. `false` hides it from the grid, game pages and press kit, but **still builds its privacy page** so you can use that link in Play Console before launch.
- `"status": "out"` + `"playUrl": "https://play.google.com/store/apps/details?id=..."` shows the Google Play badge. `"soon"` shows "Coming soon".
- `"featured": true` puts it in the homepage spotlight (one game only).
- `"youtubeId": "abc123XYZ"` adds the trailer (the part after `v=` in the YouTube link).
- Real art: put files in `src/assets/img/games/<slug>/` and add
  ```json
  "art": { "key-art": "/assets/img/games/<slug>/key-art.jpg", "icon": "/assets/img/games/<slug>/icon.png", "banner": "/assets/img/games/<slug>/banner.jpg", "screenshots": true }
  ```
  Sizes: key art 1600×1200 (4:3), banner 2100×900, icon 512×512, screenshots `screenshots/1.jpg`… at 1080×2340. Set `"screenshots": 5` to the number you have.
- Share image: replace `src/assets/img/games/<slug>/og.png` with your own 1200×630 art. A branded one is already there.
- Press downloads: add `"pressPack": "/assets/press/<slug>-press.zip"` and put the zip in `src/assets/press/`.

Then push. The site rebuilds in about a minute.

## Before going live: checklist

1. **Privacy policies.** Search the site for `[CHECK]` and confirm or fix each line, so the text matches what each app really does and its Data safety form in Play Console. Then remove the `[CHECK]` notes. This is a template, not legal advice.
2. **app-ads.txt.** Replace the placeholder line in `root/app-ads.txt` with the line from AdMob (Apps › app-ads.txt). Then set **Website** to `https://ibgstudios.tech` on your Play developer page and every game's store listing.
3. **Mailing list.** In Brevo: Contacts › Forms › create a subscription form with the email field and a boolean attribute `BETA_TESTER`. Use double opt-in. Copy the `action="..."` URL from the form's HTML code into `brevo.formAction` in `site.json`.
4. **Mithai Box.** Add its `playUrl` and full `storeTitle` in `games.json`.
5. **Play developer page.** Add its URL to `playDeveloperUrl` in `site.json` for the footer link.

## Put it on GitHub Pages with your domain

1. Create a public repository named **`ibgbymasg.github.io`** and push this folder to its `main` branch.
2. Repository **Settings › Pages › Build and deployment › Source: GitHub Actions**. The first push then publishes the site.
3. At your domain registrar, add these DNS records for `ibgstudios.tech`:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | ibgbymasg.github.io |

4. **Settings › Pages › Custom domain:** enter `ibgstudios.tech`, save, wait for the DNS check, then tick **Enforce HTTPS** (the certificate can take up to an hour).
5. Optional but recommended: in your GitHub account **Settings › Pages**, verify `ibgstudios.tech` so nobody else can use it on GitHub.

`root/CNAME` already contains `ibgstudios.tech`. Until the DNS records work, `ibgbymasg.github.io` will redirect to a domain that doesn't load yet, so set up DNS on the same day you push.
