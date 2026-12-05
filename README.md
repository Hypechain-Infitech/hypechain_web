# Hypechain Frontend

Hypechain is a creator collaboration platform for managing campaigns, partnerships, content review, performance and payments. This repository contains a Next.js frontend with public pages and separate creator, brand and administrator workspaces.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11-F69220?logo=pnpm&logoColor=white)

## Workspaces

- **Public site**: product information, pricing and authentication screens.
- **Creator**: campaign discovery, applications, invitations, offers, collaborations, Studio, HypeTags, performance and earnings.
- **Brand**: campaigns, creator discovery, invitations, applications, collaborations, content review, finances and analytics.
- **Admin**: users, verification, campaigns, collaborations, finances, disputes, analytics, audit history and settings.

These screens currently use sample data and preview interactions. Authentication, payments and many submission or administrative actions are not connected to a backend; unavailable actions are generally marked or disabled in the interface. Do not treat the displayed data as live platform records.

## Repository Layout

```text
frontend/
  app/                    Next.js App Router routes and layouts
    (web)/                Public information pages
    (auth)/               Sign-in, sign-up and verification pages
    creator/              Creator workspace routes
    brand/                Brand workspace routes
    admin/                Admin workspace routes
  features/               Workspace pages, components, navigation and sample data
    authentication/       Authentication screens
    creator/              Creator features
    brand/                Brand features
    admin/                Administrator features
    shared/               Shared interface components
    web/                  Public site components
  services/types/         Shared domain type definitions
  public/                 Images, videos and static assets
  next.config.ts          Next.js configuration
  package.json            Scripts and dependencies
```

## Prerequisites

- Node.js 24 (the project was inspected with Node.js 24.14.0). The installed Next.js package requires Node.js 20.9 or later.
- pnpm `11.10.0`, as specified in `package.json`.

On PowerShell, use `pnpm.cmd` if the `pnpm.ps1` shim is blocked by execution policy.

## Environment

No environment variables are currently referenced by the frontend, and no database is required to run the sample application. Theme and some preview interactions use browser storage; sign-up verification details are held in session storage.

## Install

From the frontend directory:

```powershell
pnpm ci
```

## Development

Start the development server:

```powershell
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000). The workspace entry points are `/creator`, `/brand` and `/admin`; authentication screens are available at `/signin` and `/signup`.

Pages are routed from `app/` and generally render components in `features/`. Sample content is maintained in each workspace's `data/` directory. Shared styling and theme variables are in `app/globals.css`.

## Build And Verify

```powershell
pnpm run lint
pnpm run build
pnpm run start
```

Run `start` after a successful production build. To lint a specific file during development:

```powershell
pnpm run exec eslint features/creator/pages/Overview.tsx
```

There is currently no test script in `package.json`.

## Notes

- The sign-in screen is a preview and does not establish an authenticated session. Workspace routes can be opened directly for review.
- Some preview state is stored locally in the browser; it is not shared across devices or a substitute for backend persistence.
- `next.config.ts` contains local development origin settings and enables React Compiler, cache components and partial prefetching. Review these settings for your environment.
- Follow [AGENTS.md](AGENTS.md) when changing the project: consult the relevant documentation bundled in `node_modules/next/dist/docs/` before writing Next.js code.
- Keep generated folders such as `.next/` and `node_modules/`, as well as local `.env` files, out of version control.
