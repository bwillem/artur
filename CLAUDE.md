# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a photography/cinematography portfolio website for Artur Gadja, built with Next.js 13+ (App Router), Chakra UI, and Tailwind CSS. The site displays portfolio work organized into categories (cinematography, gear rental, not-for-profit) with images hosted on Cloudinary.

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Architecture

### Tech Stack Hybrid Approach
This project uses **both Chakra UI and Tailwind CSS** together:
- **Chakra UI**: Primary component library for layout components (Box, Stack, Grid, etc.) and theme system
- **Tailwind CSS**: Used for custom styling, particularly the aurora background animation effect
- Components in `components/chakra.tsx` export commonly-used Chakra components marked as `'use client'`

### File Structure
- **app/**: Next.js App Router pages
  - `layout.tsx`: Root layout with Header, Footer, ThemedBackground wrapper
  - `page.tsx`: Homepage with category navigation
  - `work/page.tsx`: Gallery of work items fetched from Cloudinary
  - `work/[id]/page.tsx`: Individual project pages with images and videos
  - `about/page.tsx`, `not-for-profit/page.tsx`, `gear-rental/page.tsx`: Category pages
- **components/**: Reusable UI components
  - Client components are marked with `'use client'` directive
  - `providers.tsx`: Chakra UI provider wrapper (client component)
  - `themedBackground.tsx`: Light/dark mode background wrapper
  - `aurora-background.tsx`: Tailwind-based animated background effect
  - `imageLink.tsx`, `remoteImageLink.tsx`: Image components with overlay effects
- **util/**: Utility functions
  - `fetch.ts`: Server-only data fetching from Cloudinary (uses `cache()` for deduplication)
  - `cloudinary.ts`: URL builder for Cloudinary transformations
  - `blurPlaceholder.ts`: Server-only blur placeholder generation using Sharp
- **theme.ts**: Chakra UI theme configuration with custom fonts (Inter for body, Jost for headings)
- **styles/**: Component style overrides for Chakra UI

### Cloudinary Integration
The site uses Cloudinary for image/video hosting with a folder-based organization:
- Images fetched server-side using the Cloudinary SDK in `util/fetch.ts`
- Folders correspond to portfolio categories (e.g., "work", "work/[project-name]")
- Blur placeholders generated server-side with Sharp for progressive loading
- Image URLs constructed with transformations (e.g., `w_934` for width)
- Videos use MP4 format (filtered in `isVideo()` helper)

### Server-Side Data Fetching
- Files marked with `'server-only'` import contain server-side code only
- React `cache()` wrapper used for request deduplication
- `revalidate` export in `util/fetch.ts` sets revalidation at 24 hours

### TypeScript Configuration
- Path alias `@/*` maps to root directory for cleaner imports
- `noImplicitAny: false` (less strict typing)
- `strict: true` enabled for other type checks

### Styling Patterns
- Chakra UI props for responsive design (`display`, `flexDir`, etc.)
- Light mode only (dark mode support removed for simplicity)
- Tailwind custom animations defined in `tailwind.config.js` (aurora effect)
- Letter spacing extended in theme (`xl: 0.2em`, `2xl: 0.4em`)

### Environment Variables
The project expects these environment variables:
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`: Public Cloudinary cloud name (used client-side)
- `CLOUD_NAME`: Cloudinary cloud name (server-side, though currently commented out in config)
- `CLOUDINARY_API_KEY`: Cloudinary API credentials (commented out)
- `CLOUDINARY_API_SECRET`: Cloudinary API credentials (commented out)

Note: Cloudinary config in `cloudinary.ts` has credentials commented out, relying on environment-based auto-config.

### Image Optimization
- Next.js Image component used throughout with `placeholder='blur'`
- Remote images configured in `next.config.js` for `res.cloudinary.com` domain
- Responsive `sizes` attribute for proper image selection
- Blur placeholders generated via Sharp with quality reduction
