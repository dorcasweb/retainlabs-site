# RetainLabs website

Astro static site, hosted on Cloudflare Pages. Blog posts are Markdown. Newsletter and quote forms go to MailerLite through two Pages Functions.

## Commands
| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | local dev server at localhost:4321 |
| `npm run build` | build to `dist/` |
| `npm run preview` | preview the build |

## Add a blog post
Create `src/content/blog/your-slug.md`:

```md
---
title: "Post title"
subtitle: "One-line summary"
category: Playbook
date: 2026-12-24
readMinutes: 6
hero: /img/ind-phone.jpg
heroAlt: "Describe the image"
---

Write in Markdown. Use ## for section headings (they become the table of contents).
```
Commit and push. Cloudflare rebuilds the site automatically. Set `draft: true` to hide a post.

## Cloudflare Pages settings
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables (encrypted): `MAILERLITE_API_KEY`, `MAILERLITE_NEWSLETTER_GROUP_ID`, `MAILERLITE_LEADS_GROUP_ID`, `MAILERLITE_LEAKCHECK_GROUP_ID`

## MailerLite setup
1. Create three groups: **Newsletter** (The Follow-Up Brief), **Quote requests** and **Leak Check**.
2. In the Quote requests group, add custom fields `company`, `phone`, `lead_source`, `notes`, `leak_score`, `top_leak` (Subscribers > Fields).
3. Create an API token (Integrations > API) and add it to Cloudflare as `MAILERLITE_API_KEY`.
4. Put the two group IDs in the variables above.

## Project layout
- `src/pages/*.astro` page routes (thin wrappers)
- `src/fragments/*.html` page markup generated from the approved design
- `src/content/blog/*.md` blog posts, rendered by `src/pages/blog/[slug].astro`
- `functions/api/subscribe.js`, `contact.js` form handlers (Cloudflare Pages Functions)
- `public/site.js`, `public/site.css` interactions and global styles
- `tools/` the script that generated the fragments from the design (`npm run regen`; only needed if the design files are re-exported)

## Leak Check
The quiz lives in `src/components/LeakQuiz.astro` (questions, fixes and scoring are at the top of the file). Everyone who unlocks their plan is saved to the Leak Check group with `leak_score` and `top_leak`, so a MailerLite automation on that group can email them a follow-up.
