# The Alpha Labs Website

A modern, dark-themed tech agency website built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4 with OKLCH color system
- **Animations**: Framer Motion
- **Blog**: MDX with gray-matter and react-markdown
- **Icons**: Lucide React
- **Fonts**: Outfit (display), Plus Jakarta Sans (body), JetBrains Mono (code)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
app/
├── layout.tsx          # Root layout with Nav/Footer
├── page.tsx            # Home page
├── about/              # About page
├── blog/               # Blog listing and posts
├── contact/            # Contact form
├── services/           # Services page
├── work/               # Portfolio/case studies
├── privacy/            # Privacy policy
├── terms/              # Terms of service
├── sitemap.ts          # Dynamic sitemap
├── robots.ts           # Robots.txt
└── opengraph-image.tsx # Dynamic OG image

components/
├── layout/             # Nav, Footer
├── sections/           # Page sections (Hero, CTA, etc.)
├── ui/                 # Reusable UI components
└── blog/               # Blog-specific components

content/
└── blog/               # MDX blog posts

lib/
├── blog.ts             # Blog utilities
└── utils.ts            # Helper functions
```

## Color Palette

The site uses an OKLCH color system with black and orange as the primary palette:

- `--alpha-black`: Near-black base
- `--alpha-charcoal`: Surface cards
- `--alpha-graphite`: Elevated surfaces
- `--alpha-orange`: Primary accent
- `--alpha-ember`: Deep orange for gradients
- `--alpha-flame`: Bright highlight
- `--alpha-ink`: Body text (warm off-white)
- `--alpha-muted`: Secondary text

## Adding Blog Posts

Create MDX files in `content/blog/` with frontmatter:

```mdx
---
title: "Your Post Title"
description: "Brief description for SEO and previews"
date: "2024-12-15"
author: "The Alpha Labs"
tags: ["Tag1", "Tag2"]
---

Your content here...
```

## Deployment

The site is optimized for deployment on Vercel:

```bash
npm run build
```

### Contact form

Create a Web3Forms form for the support inbox and verify the recipient.
Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to its public form access key in
Vercel and redeploy. For local development use `.env.local` and restart Next.js.
This value is visible to visitors. Never use a secret API token here.

Without a key, the form prepares an email draft. With a key, verify a
clearly labelled test request from `/contact?topic=pilot` reaches the
support inbox with the correct reply address and service. If the provider
cannot confirm submission, visitors can retry or use the draft option.

## License

Private - The Alpha Labs
