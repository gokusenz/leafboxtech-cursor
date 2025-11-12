# Quick Start Guide

## Prerequisites

- Node.js 20+ installed
- pnpm installed (or npm/yarn)

## Setup Steps

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

3. **Configure environment variables:**
   Edit `.env` and set:
   - `DEV_PORT` (default: 3000)
   - `NEXT_PUBLIC_MODEL_NAME` (for footer credit)
   - `NEXT_PUBLIC_MODEL_LINK` (optional link to model)

4. **Start development server:**
   ```bash
   pnpm dev
   ```

5. **Open browser:**
   Navigate to `http://localhost:3000`

## Docker Development

```bash
docker compose up
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking
- `pnpm test` - Run tests
- `pnpm format` - Format code with Prettier

## Features to Test

1. **Christmas Theme**: Toggle via navigation menu (sparkles icon)
2. **Language Switch**: Toggle between Thai and English (globe icon)
3. **Navigation**: Test all pages
4. **Contact Form**: Submit test message
5. **Cookie Consent**: Should appear on first visit

## Troubleshooting

- **Port already in use**: Change `DEV_PORT` in `.env`
- **Build errors**: Run `pnpm install` again
- **Type errors**: Run `pnpm type-check` to see details

