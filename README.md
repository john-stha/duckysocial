# ducky (johnfolio landing page)

Single-page landing site offering social media marketing, website development and ads.

- `index.html`: the whole page (HTML, CSS and JS inline, fonts from Google Fonts)
- `img/`: free photos from Unsplash (Unsplash License)

Open `index.html` in a browser to preview. No build step.

Still to confirm before launch: prices (From $399 / $899 / $349), the "+230% engagement" pill, and the contact email.

## Deploy to duckysocial.com (Cloudflare Workers)

This repo is its own Worker, `ducky`, separate from johncreatives.com.
`wrangler.jsonc` attaches duckysocial.com and www.duckysocial.com as custom domains,
and Cloudflare creates the DNS records itself because the domain is on the same account.

From this repo: `npx wrangler login` once, then `npx wrangler deploy`.
Or in the Cloudflare dashboard: Workers & Pages > Create > Import a repository >
john-stha/duckysocial, branch `main`, deploy command `npx wrangler deploy`.
