# Cloudflare Workers React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Maftuuh1922/pawshome-meow-ai-cat-adoption)

A production-ready full-stack template for Cloudflare Workers featuring a modern React frontend with shadcn/ui components, Tailwind CSS, TypeScript, and a robust backend powered by Hono and Durable Objects. Includes real-time chat functionality with users and chat boards as a demo implementation.

## Features

- **Full-Stack Serverless**: React SPA frontend served via Cloudflare Workers with Durable Objects for stateful backend storage.
- **Modern UI**: shadcn/ui component library, Tailwind CSS with custom animations and themes, dark mode support.
- **Type-Safe**: End-to-end TypeScript with shared types between frontend and worker.
- **Entity-Based Storage**: Extensible Durable Objects system for users, chats, and messages with indexing for listing.
- **API Layer**: RESTful APIs via Hono with CORS, logging, and error handling.
- **Developer Experience**: Vite for fast dev server, TanStack Query for data fetching, React Router, and more.
- **Production Ready**: Error boundaries, client error reporting, health checks, and SPA routing.
- **Responsive Design**: Mobile-first with sidebar layout option and theme toggle.

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Lucide icons, React Router, TanStack Query, Sonner (toasts)
- **Backend**: Cloudflare Workers, Hono, Durable Objects, SQLite storage
- **Utilities**: clsx, tailwind-merge, Zod, Immer, Framer Motion
- **Dev Tools**: Bun, ESLint, Wrangler

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) installed and logged in (`wrangler login`)

### Installation

```bash
bun install
```

### Development

Start the local development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) (or your configured `PORT`).

The worker APIs are available at `/api/*` endpoints.

### Build for Production

```bash
bun build
```

Preview the production build:

```bash
bun preview
```

## Usage

### Frontend

- Replace `src/pages/HomePage.tsx` with your app's homepage.
- Use `src/lib/api-client.ts` for type-safe API calls.
- Leverage shadcn/ui components from `@/components/ui/*`.
- Optional sidebar layout via `AppLayout` in `src/components/layout/AppLayout.tsx`.

### Backend APIs (Worker)

Demo endpoints for users and chats:

- `GET /api/users` - List users (paginated)
- `POST /api/users` - Create user `{ "name": "..." }`
- `GET /api/chats` - List chats
- `POST /api/chats` - Create chat `{ "title": "..." }`
- `GET /api/chats/:chatId/messages` - List messages
- `POST /api/chats/:chatId/messages` - Send message `{ "userId": "...", "text": "..." }`
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/deleteMany` - Bulk delete `{ "ids": ["...", "..."] }`

Extends your routes in `worker/user-routes.ts`. Core logic in `worker/entities.ts` using the `IndexedEntity` base class.

### Data Models (Shared)

See `shared/types.ts`: `User`, `Chat`, `ChatMessage`.

## Customization

- **Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **Routes**: Add to `userRoutes` in `worker/user-routes.ts`.
- **UI**: Add pages under `src/pages/`, update router in `src/main.tsx`.
- **Theme**: Customize `tailwind.config.js` and `src/index.css`.
- **Sidebar**: Edit `src/components/app-sidebar.tsx` or remove `AppLayout`.

## Deployment

Deploy to Cloudflare Workers:

```bash
bun deploy
```

Or via Wrangler directly:

```bash
wrangler deploy
```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Maftuuh1922/pawshome-meow-ai-cat-adoption)

**Note**: Ensure your `wrangler.jsonc` is configured with your account ID. Durable Objects use SQLite migrations automatically.

## Local Testing with Wrangler

```bash
wrangler dev --remote
```

For remote development against your Cloudflare account.

## Architecture Overview

```
Frontend (React + Vite) → Worker (Hono APIs) → Durable Objects (Entities + Indexes)
                          ↓
                   GlobalDurableObject (Storage)
```

- Single `GlobalDurableObject` instance acts as centralized KV-like storage.
- One DO per entity (e.g., `user:uuid`, `chat:uuid`).
- Indexes enable efficient listing/pagination.

## Troubleshooting

- **Type Generation**: `bun cf-typegen`
- **Linting**: `bun lint`
- **Errors**: Check console and `/api/health`.
- **Seed Data**: Entities auto-seed on first list call.

## License

MIT License. See [LICENSE](LICENSE) for details.

---

Built with ❤️ for Cloudflare Workers. Happy coding!