# LeafBox Technologies Website

A modern, accessible, and performant website for LeafBox Technologies with a Christmas theme system, bilingual support (Thai/English), and comprehensive developer tooling.

## Features

- 🎄 **Christmas Theme System**: Auto-scheduled seasonal theme (Dec 1 - Jan 7, Asia/Bangkok) with manual toggle
- 🌐 **Bilingual Support**: Thai (primary) and English (secondary) with language switching
- ⚡ **Performance Optimized**: Target Lighthouse ≥90 across all metrics
- ♿ **Accessibility**: WCAG 2.2 AA compliant with keyboard navigation and ARIA landmarks
- 📱 **Responsive Design**: Mobile-first approach with modern UI components
- 🎨 **Component Library**: Reusable components built with shadcn/ui and Framer Motion
- 📊 **Analytics Ready**: Built-in tracking for CTAs, forms, theme toggles, and conversions
- 🐳 **Docker Support**: Development environment with hot-reload

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui, Radix UI
- **Animations**: Framer Motion (with reduced motion support)
- **Icons**: Lucide React
- **Internationalization**: Custom i18n solution
- **Analytics**: Custom analytics utilities (GA/GTM ready)

## Getting Started

### Prerequisites

- Node.js 20+ or Docker
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd leafboxtech-cursor
```

2. Install dependencies:
```bash
pnpm install
```

3. Copy environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
DEV_PORT=3000
MODEL_NAME=claude-sonnet-4-20250514
MODEL_LINK=https://www.anthropic.com/claude
NEXT_PUBLIC_SITE_URL=https://leafbox.tech
```

### Development

Run the development server:

```bash
pnpm dev
```

Or using Docker:

```bash
docker compose up
```

The site will be available at `http://localhost:3000` (or your configured `DEV_PORT`).

### Build

Build for production:

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

### Testing

Run tests:

```bash
pnpm test
```

Run tests in watch mode:

```bash
pnpm test:watch
```

### Linting & Formatting

Check code quality:

```bash
pnpm lint
pnpm type-check
pnpm format:check
```

Format code:

```bash
pnpm format
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── [pages]/           # Route pages
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── hero.tsx          # Hero section
│   ├── feature-grid.tsx  # Feature grid
│   ├── footer.tsx        # Footer with model credit
│   └── ...
├── lib/                  # Utilities and helpers
│   ├── christmas-theme.ts # Christmas theme logic
│   ├── i18n.ts           # Internationalization
│   └── analytics.ts      # Analytics utilities
└── public/               # Static assets
```

## Christmas Theme

The Christmas theme automatically activates from December 1 to January 7 (Asia/Bangkok timezone). Users can manually toggle it via the navigation menu.

### Theme Preferences

- **Auto**: Automatically shows Christmas theme during the season
- **On**: Always show Christmas theme
- **Off**: Never show Christmas theme

## Model Credit

The footer displays "Developed from Model [MODEL_NAME]" on every page. Configure via environment variables:

- `MODEL_NAME`: Name of the model (default: claude-sonnet-4-20250514)
- `MODEL_LINK`: Optional link to model information

## Performance Targets

- **Lighthouse**: ≥90 across SEO, Accessibility, Best Practices, Performance
- **LCP**: ≤2.5s
- **CLS**: ≤0.1
- **TBT**: ≤200ms

## Accessibility

- WCAG 2.2 AA compliant
- Keyboard navigation support
- Screen reader friendly
- Visible focus indicators
- Color contrast ≥4.5:1
- Respects `prefers-reduced-motion`

## Deployment

### Vercel

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Docker

Build and run:

```bash
docker build -t leafbox-tech .
docker run -p 3000:3000 leafbox-tech
```

## Environment Variables

See `.env.example` for all available environment variables.

## License

Copyright © 2024 LeafBox Technologies. All rights reserved.

## Support

For issues and questions, please contact: contact@leafbox.tech

