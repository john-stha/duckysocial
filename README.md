# duckysocial

Landing page for **duckysocial.com**, offering three services to businesses: social media marketing, website development and ads.

**Live:** https://duckysocial.com (also https://www.duckysocial.com)

## What's in here

- `index.html`: the whole page. HTML, CSS and JS are inline. Fonts come from Google Fonts (Inter Tight).
- `img/`: three free photos from Unsplash (Unsplash License), one per service card.
- `wrangler.jsonc`: Cloudflare Worker `ducky`, serving this folder as static assets, with duckysocial.com and www.duckysocial.com as custom domains.
- `.assetsignore`: keeps README and config files from being served.

No build step. Open `index.html` in a browser to preview.

## Current page

- **Hero:** "Get your business ___ online." with a lime highlight that rotates every 3 seconds through seen, found, chosen, booked and followed (same effect as johncreatives.com). Floating pills, a faint grid and a **Start a project** button.
- **Services:** three cards. Social media is from $399 a month, Websites from $899 one-time, and Ads from $349 a month.
- **Let's talk:** clients tick the services they need, then add their name, business and contact. Send opens a pre-filled email to stha.sithu@gmail.com.

## Deploy

When the Cloudflare Worker is imported from this repo, every push to `main` redeploys the site.
To deploy by hand from this folder, run `npx wrangler login` once, then `npx wrangler deploy`.

## To do before promoting

- Confirm the real prices (the current ones are samples).
- Confirm the "+230% engagement" pill in the hero is a real result, or remove it.
- The page title still says "johnfolio". Rename it if the brand is Ducky Social.

## Changelog

- 2026-12-21: First version live on duckysocial.com.
