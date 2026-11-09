# Ddotsmedia Corporate Website

Production-grade corporate website for **Ddotsmedia Technologies LLC** — a UAE technology company offering software development, IT infrastructure and digital growth services.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Tailwind CSS v4, CVA, shadcn/ui pattern |
| CMS | Payload CMS 3.x (integrated into Next.js) |
| Database | PostgreSQL 16 (via `@payloadcms/db-postgres`) |
| Forms | React Hook Form + Zod |
| Deployment | Docker + GitHub Actions → Hostinger VPS |

## Getting Started (Local Development)

### Prerequisites
- Node.js 20+
- PostgreSQL 16 (or use Docker Compose below)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/[org]/ddotsmedia-corporate-website.git
cd ddotsmedia-corporate-website

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Configure environment
cp .env.example .env.local
# Edit .env.local — set PAYLOAD_SECRET and DATABASE_URL at minimum

# 4. Start dev server
npm run dev
```

### Using Docker Compose (recommended)

```bash
cp .env.example .env.local
# Set PAYLOAD_SECRET and POSTGRES_PASSWORD in .env.local
docker compose up -d
```

App will be available at http://localhost:3000  
Payload CMS admin: http://localhost:3000/admin

## Project Structure

```
src/
├── app/
│   ├── (website)/          # Public-facing pages (route group)
│   │   ├── about/
│   │   ├── contact/
│   │   ├── portfolio/
│   │   ├── services/
│   │   ├── request-a-quote/
│   │   ├── book-a-consultation/
│   │   ├── privacy-policy/
│   │   ├── terms-and-conditions/
│   │   └── cookie-policy/
│   ├── api/
│   │   └── leads/           # Form submission API routes
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── ui/                  # Design system primitives
│   ├── navigation/          # Header component
│   ├── layout/              # Footer component
│   ├── homepage/            # Homepage section components
│   └── forms/               # Contact, quote, consultation forms
├── payload/
│   ├── collections/         # Users, Leads, Projects, Posts, Media
│   ├── globals/             # SiteSettings
│   └── payload.config.ts
├── lib/utils.ts
└── config/site.ts
```

## Content Management

Access Payload CMS admin at `/admin`. First-run creates an admin user.

**Collections:**
- **Leads** — form submissions; visible to `admin` and `lead-manager` roles only
- **Projects** — portfolio entries; require company verification before publishing
- **Posts** — blog / insights articles
- **Media** — file uploads (images, PDFs)

**Globals:**
- **Site Settings** — contact details, social links, analytics IDs

> ⚠️ Portfolio entries require company authorisation of attribution, screenshots and live status before publishing.

## Deployment

**Staging** deploys automatically on push to `develop`.  
**Production** requires manual approval via GitHub Environments (configure a required reviewer in Settings → Environments → production).

See `.github/workflows/deploy.yml` for the full CI/CD pipeline.

## Content Guidelines

- Never publish unverified company statistics, client names, testimonials or certifications.
- Portfolio entries must be verified by company management before publishing.
- Contact details should be managed in Payload CMS → Site Settings, not hardcoded.

## Licence

Proprietary — © Ddotsmedia Technologies LLC. All rights reserved.
