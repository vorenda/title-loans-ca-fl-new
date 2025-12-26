# Direct Title Loans - NextJS Website

Complete NextJS 15 website for Direct Title Loans with full SEO optimization, state compliance, and lead capture.

## Project Structure

```
├── app/
│   ├── (main)/              # Main site with header/footer
│   │   ├── page.tsx         # Homepage
│   │   ├── services/        # Service pillar pages
│   │   ├── locations/       # State & city pages
│   │   ├── privacy-policy/
│   │   ├── terms-and-conditions/
│   │   ├── e-consent/
│   │   └── ccpa/
│   ├── (minimal)/           # Lead capture (no header/footer)
│   │   ├── apply/           # Application wizard
│   │   └── sda/             # Dealer application
│   └── api/
│       └── privacy-request/ # CCPA request handler
├── components/              # Shared components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Breadcrumbs.tsx
│   ├── LegalPageLayout.tsx
│   └── FormConsent.tsx
└── public/                  # Static assets

```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **SEO**: Metadata API, Schema.org markup

## Development

Install dependencies:
```bash
npm install
```

Run development server (port 3456):
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Key Features

### SEO Optimization
- Dynamic metadata for all pages
- Schema.org markup (FAQPage, FinancialService, BreadcrumbList)
- XML sitemap
- robots.txt
- Canonical URLs

### State Compliance
- California DFPI regulations integrated
- Florida OFR regulations integrated
- CCPA interactive privacy request form
- Comprehensive legal pages

### Lead Capture
- Multi-step application wizard (/apply)
- Minimal layout for conversion optimization
- Form consent component
- E-consent agreement integration

### Performance
- Server components by default
- Static site generation for all pages
- Optimized images (Next.js Image component ready)
- CSS-in-JS avoided (uses Tailwind)

## Content Sources

All content is generated from JSON data files:
- `locations.json` - Location data
- `service-schema-template.json` - Service definitions
- `state-compliance/*.json` - State regulations
- `city-pages/*.json` - City-specific content

## Deployment

The site is ready for deployment to Vercel, Netlify, or any Node.js hosting platform.

### Environment Variables

Create `.env.local` for:
```
NEXT_PUBLIC_SITE_URL=https://www.directtitleloans.com
```

## License

Proprietary - Direct Title Loans
