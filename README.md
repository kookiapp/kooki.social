
# Kooki
> A modern, high-performance landing page for Kooki, a social marketplace connecting home cooks with food lovers.

<img width="1915" height="1077" alt="kookiweb" src="https://github.com/user-attachments/assets/3f8aa680-4c7d-4292-9bc2-28b76a5fac0d" />

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kookiapp/kooki.social.git
   cd kooki.social
   ```

2. **Install dependencies:**
   ```bash
   bun install
   ```

3. **Start development server:**
   ```bash
   bun run dev
   ```
   The site will be available at `http://localhost:4321`

4. **Build for production:**
   ```bash
   bun run build
   ```

5. **Preview production build:**
   ```bash
   bun run preview
   ```

## Available Commands

All commands are run from the root of the project:

| Command | Action |
|---------|--------|
| `bun install` | Install dependencies |
| `bun run dev` | Start dev server at `localhost:4321` |
| `bun run build` | Build production site to `./dist/` |
| `bun run preview` | Preview production build locally |
| `bun run test` | Run Playwright tests |
| `bun run test:ui` | Run tests in interactive UI mode |
| `bun run test:headed` | Run tests in headed browser |
| `bun run test:debug` | Debug tests with Playwright Inspector |
| `bun run test:report` | View last test run report |
| `bun run worker:dev` | Test Cloudflare Worker locally |
| `bun run worker:deploy` | Deploy worker to Cloudflare |
| `bun run worker:tail` | Stream worker logs in real-time |
| `bunx wrangler secret put RESEND_API_KEY` | Update Resend API key secret |
| `bunx wrangler secret put ADMIN_EMAIL` | Update admin email secret |
| `bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT * FROM waitlist ORDER BY created_at DESC;"` | View all waitlist entries |
| `bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT COUNT(*) as total FROM waitlist;"` | Count total signups |
| `bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT * FROM waitlist;" --json > waitlist-export.json` | Export waitlist data to JSON |
