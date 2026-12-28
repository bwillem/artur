# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The website for ThinkFarm Productions, Art Gajda's film production and equipment rental company in Kelowna, BC. It replaces the WordPress site at thinkfarmproductions.ca. Built with Next.js 16 (App Router), React 19 and Tailwind CSS 3, with media on Cloudinary. The build plan is tracked in GitHub issues.

The surname is spelled **Gajda**, not "Gadja".

## Commands

```bash
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run check:content   # slugs, story files, alt text, photos on Cloudinary
npm run build           # runs check:content first; needs Cloudinary credentials
npm start
```

## Pull requests

Before any PR merges, always:

1. Run an independent review agent on the full PR diff. It must be a fresh agent that did not write the code, told what the change should do but not what to conclude.
2. Verify each finding against the code or by running it. Reviewers can be wrong.
3. Fix confirmed problems. If the fixes are more than trivial, review them the same way.
4. Record the findings and what was done about each in a PR comment.

The repo is public: keep credentials, private contact details and candid client notes out of commits, issues and PRs.

## Architecture

- **app/**: pages. All pages are static and change only on deploy.
- **components/**: server components by default. Only add `'use client'` where interaction needs it.
- **content/**: site content as typed data (`types.ts`). There is no CMS.
  - `site.ts`: contact details, navigation, social links
  - `projects.ts`: portfolio and showreel. A project without a `video` is "coming soon" and gets no page.
  - `gear.ts`, `rentals.ts`: equipment list, truck and rental terms. Gear `id`s must stay stable.
  - `stories/`: `index.ts` lists the posts, with one MDX file per slug. Slugs match the original site's addresses.
  - `photos.ts`: photos for other pages
- **util/cloudinary.ts**: builds Cloudinary URLs. Safe in the browser.
- **util/media.ts**: server-only Cloudinary folder listing and blur placeholders.
- **util/projects.ts**: temporary project list read from Cloudinary, until `content/projects.ts` replaces it.

`params` in dynamic routes is a Promise and must be awaited.

### Images and video

- Photos live under `thinkfarm/` on Cloudinary and are referenced by public ID, always with alt text.
- Use `CloudinaryImage` for Cloudinary media. It fills its positioned parent and needs `alt` and `sizes`. Cloudinary handles format, quality and cropping, bypassing the Next.js optimizer.
- Set `preload` only on the main image at the top of a page.
- Use `alt=""` inside `ImageLink`, because its title already names the link.
- Use `Video` for YouTube and Vimeo. It loads the player on click. Set `embeddable: false` when the owner blocks embedding.

### Styling

- Tailwind only. Headings use Jost, body text uses Inter.
- `tracking-label` and `tracking-title` give the site's wide letter spacing.
- Light mode only.
- Each page has exactly one `h1`.

### Environment variables

- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`: used to build media URLs
- `CLOUDINARY_URL`: server-side API credentials
