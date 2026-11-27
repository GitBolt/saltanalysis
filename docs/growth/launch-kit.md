# Exam-season launch kit (Dec 2026 – Feb 2027)

Things only you can do (they need your accounts). Everything in the code is already shipped.

## 1. Bing Webmaster Tools (10 min, do first)

ChatGPT Search and Copilot lean on Bing's index.

1. Go to bing.com/webmasters, sign in, choose **Import from Google Search Console** (fastest), or add `https://saltanalysis.com` and verify with a DNS TXT record in Vercel.
2. Submit `https://saltanalysis.com/sitemap.xml`.
3. IndexNow is already wired up: the key file is live at `/d11984b2bbd8541f730b56e4aef710c3.txt`. After each production deploy that adds or changes pages, run:
   `yarn indexnow` (all URLs) or `node scripts/indexnow.mjs /ion /test` (only some sections).

## 2. Google Search Console

- Resubmit `sitemap.xml` so Google sees the new `lastmod` dates and the new `/ion`, `/test`, `/group`, `/identify`, `/exam` and `/salt-analysis-chart` pages.
- Use URL Inspection → Request indexing on: `/salt-analysis-chart`, `/exam`, `/ion`, `/test`, `/group`, `/test/brown-ring-test`, `/ion/ammonium-nh4`.

## 3. Reddit (early January, once)

Post once, as yourself, and answer every comment. Do not cross-post the same text on the same day.

**r/CBSE**, title: `Made a free unknown-salt simulator for the chem practical (plus a 1-page chart PDF)`

> Practicals are coming up, so I added an Exam Mode to saltanalysis.com. You get a random salt from the usual exam list, choose tests in order (dilute/conc H₂SO₄, groups 0–VI…), it shows the observation, and you name the cation + anion at the end.
> There's also a one-page chart PDF (anion tests, group reagents, confirmatory tests, flame colours) you can print or keep on your phone, and every salt page now has a 3-question viva check.
> Free, no login. If any observation is wrong for your board, tell me and I'll fix it.

Before posting: last year's r/CBSE thread had a report of a page stuck on "In progress". Find that comment, reproduce it on a phone, and fix it first; then mention it in the post.

**r/JEENEETards**: same idea, shorter, lead with the chart PDF (JEE/NEET students mostly want the inorganic qualitative-analysis facts).

Also search r/CBSE for "salt analysis" in the last 3 months and answer open questions with the specific page (e.g. `/test/chromyl-chloride-test`), not the homepage.

## 4. Teachers (Google Classroom already sends traffic)

Message for chemistry teachers you know, or school WhatsApp groups:

> Free one-page salt analysis chart for Class 11/12 practicals (A4 PDF): https://saltanalysis.com/salt-analysis-chart?utm_source=teacher&utm_medium=share
> Students can also practise on a random unknown salt: https://saltanalysis.com/exam?utm_source=teacher&utm_medium=share

## 5. What to watch in Mixpanel

New events: `Share Clicked` (channel, placement), `Chart Downloaded` (pdf/png/print), `Exam Mode Started` / `Exam Mode Step` / `Exam Mode Finished`, `Mini Quiz Answered` / `Mini Quiz Finished`, `Salt Revised`.
Every visitor now carries `first_utm_source`, `first_referrer_domain` and `first_landing_path` super properties, so you can break down any event by how that person first arrived (e.g. `utm_source = whatsapp`).

Suggested board: weekly unique users by `first_utm_source`; `Share Clicked` by `placement`; Exam Mode funnel Started → Finished; week-1 retention for users who did `Salt Revised` vs those who did not.
