# coreteam.eu

Static rebuild of the coreteam.eu website (previously PHP), ready for GitHub Pages.
Plain HTML, one stylesheet, one small script. No build step, no framework.

## Structure

```
index.html            home
apps/index.html       /apps/     — app development portfolio
sound/index.html      /sound/    — music and sound portfolio
about/index.html      /about/    — about + clients
contact/index.html    /contact/  — contact details
404.html              not-found page (GitHub Pages serves this automatically)
assets/css/site.css   all styles
assets/js/site.js     mobile nav toggle + random home quote
assets/img/           images
.nojekyll             serve files as-is, skip Jekyll processing
old_site/             mirror of the old PHP site, kept as a reference (gitignored)
```

Pages live in directories so the live URLs stay exactly what they are today
(`/apps`, `/sound`, `/about`, `/contact`) and existing inbound links keep working.
GitHub Pages redirects `/apps` to `/apps/` on its own.

## Deploying

```bash
git init && git add . && git commit -m "Static rebuild of coreteam.eu"
git branch -M main
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Then in the repository: **Settings → Pages → Source: Deploy from a branch →
`main` / `/ (root)`**.

To keep the coreteam.eu domain, add the domain under Settings → Pages → Custom
domain (that writes a `CNAME` file), and point DNS at GitHub:

- `A` records for the apex to `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153`
- or a `CNAME` for `www` to `<user>.github.io`

Do not add the `CNAME` file before the domain is ready — while the site is
served from `<user>.github.io/<repo>/`, it would break the URLs.

## Local preview

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>. Use a server rather than opening the files
directly, so the directory URLs resolve.

## What changed from the old site

- **YouTube and SoundCloud embeds work again.** On the old site none of them
  rendered. `http://maps.google.com/maps/api/js` was blocked as mixed content on
  the HTTPS page, which left `google` undefined; `assets/js/scripts.js` then threw
  inside its jQuery `ready` handler, and jQuery abandoned the remaining `ready`
  callbacks — including the inline script that turned the custom `<youtube>` and
  `<soundcloud>` tags into iframes. The URLs were left on the page as plain text.
  Embeds are now plain `<iframe>` elements in the HTML, over HTTPS, with no
  JavaScript involved, so nothing can suppress them.
- Dropped jQuery, Bootstrap, flexslider, prettyPhoto, quicksand, jflickrfeed,
  jquery.tweet, Google Maps, the Facebook SDK and the dead Universal Analytics tag.
- Images: ~2.2 MB down to ~430 KB. Large screenshots were resized, decorative
  images and background patterns dropped, and everything below the fold is lazy loaded.
- Sliders and the modal gallery became a plain thumbnail grid linking to the
  full image.
- Partner links that had gone dead (undertango.lv, komuna7.lv, airport.lv,
  leoburnett.lv, bigidea.lv, lemonbox.lv) are no longer links; the logos and
  credits remain. Live ones were upgraded to HTTPS, and `fms.lv` and
  `mutestudija.lv` now point at their current domains (horizon.lv, mute.lv).
