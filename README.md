# duckysocial

Landing page for **Ducky Social** (duckysocial.com), offering three services to businesses: social media marketing, website development and ads.

**Live:** https://duckysocial.com (also https://www.duckysocial.com)

## What's in here

- `index.html`: the whole page. HTML, CSS and JS are inline. Fonts come from Google Fonts (Inter Tight).
- `blog/`: the blog. `blog/index.html` is the list, each post is `blog/<post-name>/index.html`, and all of them share `blog/blog.css`.
- `careers/index.html`: the careers page. It uses `blog/blog.css` plus a few styles of its own.
- `img/`: free photos from Unsplash (Unsplash License). `social/web/ads.jpg` are the service cards; `s-*`, `w-*`, `a-*` are the Sample work cards. `w-dimsum.jpg`, `w-pho.jpg` and `w-thosai.jpg` are screenshots of real restaurant site concepts from the sg-website repo, with the restaurant name and logo hidden (not Unsplash).
- `img/logo.png`, `img/logo-light.png`: the Ducky Social logo (light version is used on the dark footer).
- `favicon.svg`, `favicon.png`, `favicon.ico`, `apple-touch-icon.png`: the tab/bookmark icon (the full Ducky Social logo on white).
- `og.png`: the 1200×630 share image used when the link is posted on Facebook, LINE, WhatsApp or X.
- `robots.txt`, `sitemap.xml`: for search engines. AI crawlers are explicitly allowed.
- `llms.txt`: a plain-text summary of the business for AI assistants.
- `wrangler.jsonc`: Cloudflare Worker `ducky`, serving this folder as static assets, with duckysocial.com and www.duckysocial.com as custom domains.
- `.assetsignore`: keeps README and config files from being served.

No build step. Open `index.html` in a browser to preview.

## Current page

- **Hero:** "Get your business ___ online." with a lime highlight that rotates every 3 seconds through seen, found, chosen, booked and followed (same effect as johncreatives.com). Floating pills, a faint grid and a **Start a project** button.
- **Services:** three cards. Social media is from $399 a month, Websites from $899 one-time, and Ads from $349 a month.
- **Sample work:** tabs for Websites, Ads and Social media (Websites opens first), each in its own style. Every card in every tab is the same 4:3 landscape size (up to 600 × 450px, set by `--cw` and `--ch` on `.panel`). Social posts use the desktop Instagram layout, with the photo on the left and the caption on the right, and they scroll left to right on every screen, using swipe, trackpad, the ← → buttons or the arrow keys. Social media shows phone frames with Instagram posts, Websites shows browser windows with homepages, and Ads shows sponsored Facebook/Instagram posts. The first three Websites cards are real site concepts for Singapore restaurants (dim sum, Vietnamese, South Indian; from the sg-website repo), shown without their real names or logos. The rest are concept samples with example business names. Replace them with real client work by swapping the images in `img/` and the names in the `soc`, `web` and `ads` cards in `index.html`.
- **Let's talk:** clients tick the services they need, then add their name, business and contact. Send opens a pre-filled email to John. A "Request a call" card lets visitors ask for a free 20-minute Google Meet call (name, contact, preferred day and time). `worker.js` emails the request to John via Cloudflare Email Service and the visitor sees "John will contact you within 24 hours" only after the email is sent; John confirms and sends the Meet link by hand.
- **Footer:** a dark rounded block with the logo, a one-line description, a Start a project button, and Services, Studio and Get in touch links (including Blog, Careers, email and LinkedIn). Below that are the copyright line, which updates the year automatically, and a large faded wordmark.
- **Chat button:** a floating WhatsApp button (bottom right) that opens a chat directly. The number is never shown on the page. To change it, or to add LINE, edit `WHATSAPP` and `LINE_ID` near the top of the script in `index.html`. A button only appears when its value is filled in.

## SEO basics (done)

- Title and meta description written for search.
- Canonical URL, robots meta, favicon and app icon.
- Open Graph and Twitter card tags with `og.png`, so shared links show a preview.
- Structured data (JSON-LD): `ProfessionalService` with the three services and prices, plus `WebSite`.
- `sitemap.xml` and `robots.txt`.

## Blog

Linked only from the footer (Studio → Blog), on purpose. It isn't in the top menu.

- `/blog/small-business-website-cost/`: targets "how much does a small business website cost". Prices come from the sources listed at the end of the post, checked December 2026. Recheck them once a year and update the year in the title.
- `/blog/google-business-profile-checklist/`: targets "Google Business Profile checklist". Ticks are saved in the visitor's browser, and there is a print button.

**To add a post:** copy an existing post folder and rename it. Change the title, description, canonical and `og:` tags, the JSON-LD, the date and the text. Then add a card to `blog/index.html` (and its JSON-LD) and a `<url>` to `sitemap.xml`. The header and footer are copied into every page, so a footer change has to be made in `index.html`, `careers/index.html` and each blog page.

**Getting backlinks:** both posts invite people to reuse the table or checklist with a link back. Share them on LinkedIn, link to them from johncreatives.com, and send the checklist to local business groups. Don't buy links or swap them in bulk: Google's spam policies count that as link spam.

## Careers

`/careers/` is linked only from the footer (Studio → Careers). It lists two roles, Social Media Intern and Social Media Executive, and applications go to john.a@duckysocial.com.

- **To close a role:** delete its `<article class="role">` block and update the intro line, the page title and descriptions, and `llms.txt`.
- **Still to add:** location or remote, pay, and full-time or part-time for each role. Once those are known, add `JobPosting` structured data so the roles can appear in Google's job search.

## AI search roadmap

The goal is for ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews to understand and recommend Ducky Social.

**Done**
- AI crawlers allowed in `robots.txt` (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Applebot-Extended).
- `llms.txt` with a plain-language summary of the services, prices and who they're for.
- Structured data describing the business and its offers.

**Next**
1. Submit the site to Google Search Console and Bing Webmaster Tools, and send in the sitemap. Bing also feeds ChatGPT search.
2. Create a Google Business Profile, with category Marketing agency, the website link and photos. This matters most for local "near me" searches and AI answers.
3. Add the location or service area (city or country) to the page and the structured data.
4. Add an FAQ section with 5 to 6 real client questions, marked up as `FAQPage`. AI answers often quote FAQs.
5. Add 2 or 3 short case studies with real numbers, each on its own page. AI tools cite concrete results.
6. Get listed where AI tools look: Clutch, LinkedIn company page, Facebook page, and local business directories, all with the same name and link.
7. Collect Google reviews from the first clients, then add `Review` and `AggregateRating` markup once they're real.
8. Every few months, ask ChatGPT, Perplexity and Gemini "best social media agency for small businesses in [city]" and note whether Ducky Social shows up.

## Call requests (Cloudflare setup)

1. Cloudflare dashboard → Compute → Email Service → Email Sending → Onboard Domain → duckysocial.com → Done (adds cf-bounce MX/SPF/DKIM records, and DMARC if missing).
2. Workers & Pages → ducky → Settings → Variables and Secrets → add a **Secret** `CALL_TO` = the inbox john.a@ forwards to (a verified Email Routing destination). Without it the Worker sends to john.a@duckysocial.com, which the Free plan may refuse.
3. Test the form on duckysocial.com. If sending fails, the visitor is told to use WhatsApp or email instead, so no request is silently lost.

## Deploy

When the Cloudflare Worker is imported from this repo, every push to `main` redeploys the site.
To deploy by hand from this folder, run `npx wrangler login` once, then `npx wrangler deploy`.

## To do before promoting

- Replace the concept samples with real client work as it comes in.
- Confirm the real prices (the current ones are samples).
- Confirm the "+230% engagement" pill in the hero is a real result, or remove it.
- Add a LINE ID if you want a LINE button.

## Changelog

- 2026-12-28: Added the careers page (footer link only) with Social Media Intern and Social Media Executive roles. Added it to `sitemap.xml` and `llms.txt`.
- 2026-12-28: Added the blog (footer link only) with two posts: website cost and Google Business Profile checklist. Added them to `sitemap.xml` and `llms.txt`. Removed the About John link from the footer.
- 2026-12-28: Hid the Request a call card and all WhatsApp contact (chat button, footer link, form wording) for now. Email is the only contact. To restore: `SHOW_CALL=true` and `WHATSAPP='66929676648'` in index.html, and re-add the footer WhatsApp link.
- 2026-12-27: Replaced the booking-link card with a "Request a call" form; added `worker.js` (POST /api/call-request → email to John) and the send_email binding in wrangler.jsonc.
- 2026-12-27: Added a "Book a free 20-minute Google Meet call" card in Let's talk. It stays hidden until `BOOKING_URL` in index.html is set to John's Google Calendar booking page.
- 2026-12-27: Tab and bookmark icon is now the full Ducky Social logo on white (favicon.svg/png/ico, apple-touch-icon.png).
- 2026-12-27: Contact email is now john.a@duckysocial.com everywhere (Let's talk link, form recipient, footer, JSON-LD).
- 2026-12-22: Added a South Indian restaurant website concept (img/w-thosai.jpg) as the third Websites card, real name hidden.
- 2026-12-22: Services now run Websites, Ads, Social media everywhere (service cards, Sample work tabs with Websites open first, contact form, footer).
- 2026-12-22: Added a Vietnamese restaurant website concept (img/w-pho.jpg) as the second Websites card, with the real name and shop sign hidden.
- 2026-12-21: Hid the restaurant's real name and logo on the dim sum card; it now reads "Dim sum restaurant, Singapore".
- 2026-12-21: Added a dim sum restaurant website concept as the first card in Sample work > Websites (img/w-dimsum.jpg).
- 2026-12-21: Replaced the text logo with the Ducky Social logo in the header and footer.
- 2026-12-21: New professional footer. Sample cards are now 4:3 landscape.
- 2026-12-21: Social, website and ad samples are now all the same card size.
- 2026-12-21: Sample work cards are bigger and scroll sideways on desktop too, with ← → buttons.
- 2026-12-21: Added the Sample work section with Social media, Websites and Ads tabs, plus a Work link in the nav.
- 2026-12-21: Logo and footer now say "Ducky Social", with the duck icon.
- 2026-12-21: Tab title "Ducky Social" and a duck favicon. Added a WhatsApp chat button, SEO basics (description, share image, canonical, structured data, sitemap, robots) and AI-readability (`llms.txt`, AI crawlers allowed). README now has an AI search roadmap.
- 2026-12-21: First version live on duckysocial.com.
