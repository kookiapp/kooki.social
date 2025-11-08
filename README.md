# Kooki.social - Landing Page

A modern, high-performance landing page for Kooki, a social marketplace connecting home cooks with food lovers.

## 🚀 Quick Start

### Prerequisites

- **Bun** 1.0+ (or Node.js 18+)
- **Git**
- **Cloudflare Account** (for worker deployment)

### Installation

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

## 📦 Tech Stack

### Frontend
- **[Astro 5](https://astro.build)** - Static site generator with partial hydration
- **[Tailwind CSS v4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Alpine.js](https://alpinejs.dev)** - Lightweight JavaScript framework for interactivity
- **[Google Fonts](https://fonts.google.com)** - Inter font family

### Backend (Waitlist API)
- **[Cloudflare Workers](https://workers.cloudflare.com)** - Serverless edge computing
- **[Cloudflare D1](https://developers.cloudflare.com/d1/)** - SQLite database at the edge
- **[Cloudflare KV](https://developers.cloudflare.com/kv/)** - Key-value storage for rate limiting
- **[Resend](https://resend.com)** _(optional)_ - Email notifications

### Testing & CI/CD
- **[Playwright](https://playwright.dev)** - End-to-end testing
- **[GitHub Actions](https://github.com/features/actions)** - Automated testing on push
- **[Cloudflare Pages](https://pages.cloudflare.com)** - Automatic deployments

## 📁 Project Structure

```
kooki.social/
├── src/
│   ├── components/          # Astro components
│   │   ├── Navigation.astro # Site header with mobile menu
│   │   ├── Hero.astro       # Hero section with CTA
│   │   ├── ProblemStatement.astro
│   │   ├── FeaturesSection.astro
│   │   ├── HowItWorks.astro
│   │   ├── WhyKooki.astro   # Mission/vision section
│   │   ├── CTASection.astro # Final call-to-action
│   │   ├── Footer.astro     # Site footer with social links
│   │   ├── WaitlistModal.astro # Waitlist form modal
│   │   ├── Modal.astro      # Reusable modal wrapper
│   │   └── SEO.astro        # Meta tags and structured data
│   ├── layouts/
│   │   └── Layout.astro     # Base HTML layout
│   ├── pages/
│   │   └── index.astro      # Homepage
│   ├── styles/
│   │   └── global.css       # Global styles and Tailwind config
│   └── assets/              # Images and static assets
├── workers/
│   ├── waitlist.ts          # Cloudflare Worker for waitlist API
│   └── schema.sql           # D1 database schema
├── tests/
│   └── smoke.spec.ts        # Playwright smoke tests
├── public/
│   ├── favicon.svg          # Site favicon
│   ├── kooki-og.png         # Open Graph image
│   ├── robots.txt           # Search engine directives
│   └── _headers             # Cloudflare headers config
├── astro.config.mjs         # Astro configuration
├── playwright.config.ts     # Playwright configuration
├── wrangler.toml            # Cloudflare Worker configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

## 🛠️ Available Commands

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

## 🔧 Cloudflare Worker Setup

The waitlist form is powered by a Cloudflare Worker with D1 database storage, KV rate limiting, and optional email notifications.

### 1. Install Wrangler

```bash
bun add -D wrangler
```

### 2. Login to Cloudflare

```bash
bunx wrangler login
```

### 3. Create D1 Database

```bash
bunx wrangler d1 create kooki-waitlist-db
```

Copy the `database_id` from the output and update `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "kooki-waitlist-db"
database_id = "YOUR_DATABASE_ID_HERE"
```

### 4. Initialize Database Schema

```bash
bunx wrangler d1 execute kooki-waitlist-db --remote --file=workers/schema.sql
```

### 5. Create KV Namespace

```bash
bunx wrangler kv:namespace create "RATE_LIMIT"
```

Copy the `id` from the output and update `wrangler.toml`:

```toml
[[kv_namespaces]]
binding = "RATE_LIMIT"
id = "YOUR_KV_NAMESPACE_ID_HERE"
```

### 6. (Optional) Configure Email Notifications

If you want email notifications for new signups:

1. Sign up for [Resend](https://resend.com) and get an API key
2. Add secrets to your worker:
   ```bash
   bunx wrangler secret put RESEND_API_KEY
   bunx wrangler secret put ADMIN_EMAIL
   ```

### 7. Deploy Worker

```bash
bun run worker:deploy
```

### 8. Update Frontend Endpoint

Update the API endpoint in `src/components/WaitlistModal.astro`:

```javascript
const API_ENDPOINT = 'https://your-worker.your-subdomain.workers.dev';
```

### Testing Locally

Test the worker with local D1 and KV:

```bash
bun run worker:dev
```

The worker will be available at `http://localhost:8787`

### Worker Features

- ✅ Email validation
- ✅ Duplicate email detection
- ✅ Rate limiting (5 requests per IP per hour)
- ✅ D1 database storage
- ✅ Optional email notifications via Resend
- ✅ CORS support for cross-origin requests
- ✅ Comprehensive error handling

## 🎨 Design System

Kooki uses a bold, modern design aesthetic with sharp edges, high contrast, and clean typography.

### Color Palette

Colors are defined using CSS custom properties in `src/styles/global.css`:

#### Primary Colors (Orange)
The primary orange represents warmth, appetite, and home cooking:

- `primary-50`: `#FFF5F0` - Lightest tint, for subtle backgrounds
- `primary-100`: `#FFE8DC` - Light tint, for hover states
- `primary-500`: `#FF6B35` - **Main orange** - Primary brand color
- `primary-600`: `#E55A2B` - Darker shade for hover states
- `primary-700`: `#CC4A21` - Darkest shade for active states

#### Secondary Colors (Gray)
The secondary gray is used for text and neutral elements:

- `secondary-500`: `#2D3748` - Main text color
- `secondary-600`: `#1A202C` - Darker text, headings

#### Accent Colors (Green)
The accent green represents freshness and success states:

- `accent-500`: `#48BB78` - Success messages, checkmarks

#### Neutral Colors
- `gray-200`: `#e5e7eb` - Borders, subtle dividers

### Typography

**Font Family:** Inter (loaded from Google Fonts)

**Available weights:**
- Regular (400) - Body text
- Medium (500) - Emphasized text
- Semibold (600) - Subheadings
- Bold (700) - Headings

**Usage in Tailwind:**
```html
<h1 class="font-bold text-5xl">Bold Heading</h1>
<h2 class="font-semibold text-3xl">Semibold Subheading</h2>
<p class="font-normal text-base">Regular body text</p>
```

### Tailwind CSS v4 Configuration

Kooki uses **Tailwind CSS v4**, which uses CSS-based configuration instead of JavaScript config files.

Custom design tokens are defined in `src/styles/global.css`:

```css
@import "tailwindcss";

@theme {
  --color-primary-500: #FF6B35;
  --color-secondary-500: #2D3748;
  --color-accent-500: #48BB78;
  --font-family-sans: Inter, system-ui, sans-serif;
}
```

All default Tailwind classes remain available and can be used alongside custom design tokens.

## 📦 Component Documentation

### Core Components

#### `Navigation.astro`
Site header with responsive design:
- Desktop: Logo, nav links, "Join Waitlist" CTA
- Mobile: Hamburger menu with full-screen takeover
- Animated transitions and hover effects

#### `Hero.astro`
Hero section with:
- Large typography and product positioning
- Stats grid showcasing key metrics
- Primary CTA button with slide-in hover effect
- Product screenshot placeholder
- Geometric background shapes

#### `ProblemStatement.astro`
Diagonal split layout introducing the problem Kooki solves:
- Full black background with orange accent
- Numbered list of key pain points
- Clip-path diagonal split design

#### `FeaturesSection.astro`
Grid of feature cards showcasing core functionality:
- 6 feature cards in responsive grid
- Large background numbers
- Hover transform effects
- Icon placeholders for future graphics

#### `HowItWorks.astro`
3-step process with visual timeline:
- Square number badges with offset borders
- Horizontal connector lines between steps
- Clear, actionable copy

#### `WhyKooki.astro`
Mission and vision section:
- 3 content cards with alternating styles (black, orange, white)
- Large card titles
- Honest messaging about the product vision

#### `CTASection.astro`
Final call-to-action before footer:
- Split black/orange design
- Rotated "KOOKI" watermark
- Large CTA button with slide-in effect

#### `Footer.astro`
Site footer with:
- Social media links (X/Twitter, Instagram, TikTok)
- Copyright and legal links
- Company tagline

#### `WaitlistModal.astro`
Modal with waitlist signup form:
- Email input (required)
- Name input (optional)
- User type dropdown (foodie/creator/vendor/other)
- Client-side validation
- Loading states
- Success/error messages
- Alpine.js form handling

#### `Modal.astro`
Reusable modal wrapper:
- Backdrop with click-to-close
- ESC key handling
- Mobile: Bottom sheet with drag handle
- Desktop: Centered modal with border
- Smooth open/close animations

#### `SEO.astro`
Comprehensive SEO meta tags:
- Open Graph tags for social sharing
- Twitter Card metadata
- Canonical URLs
- JSON-LD structured data (Organization, WebSite)
- Theme color and favicon references

### Alpine.js Integration

Interactive features are powered by Alpine.js:

**Waitlist Form (`WaitlistModal.astro`):**
```javascript
waitlistForm() {
  return {
    formData: { email: '', name: '', userType: '' },
    loading: false,
    success: false,
    error: null,
    emailError: null,
    
    submitForm() {
      // Validate and submit to worker API
      // Handle success/error states
    }
  }
}
```

**Mobile Menu (`Navigation.astro`):**
```javascript
{ mobileMenuOpen: false }
```

## 🧪 Testing

Kooki uses **Playwright** for end-to-end testing to ensure critical user flows work correctly.

### Running Tests

```bash
# Run all tests
bun run test

# Run tests in UI mode (interactive)
bun run test:ui

# Run tests in headed mode (see browser)
bun run test:headed

# Debug tests with inspector
bun run test:debug

# View last test report
bun run test:report
```

### Test Suite (Smoke Tests)

Located in `tests/smoke.spec.ts`:

1. **Homepage loads** - Verifies page renders with correct title and navigation
2. **Modal opens** - Tests modal trigger and form field visibility
3. **Form validation** - Checks submit button states based on form input
4. **Modal closes** - Tests ESC key functionality

### Test Configuration

Tests run on:
- **Desktop Chrome** (Chromium)
- **Mobile** (iPhone 12 viewport with Chromium)

**Key settings:**
- Parallel execution enabled
- 1 retry on CI failures
- Screenshots on failure
- Automatic dev server startup

### Continuous Integration

Tests run automatically via GitHub Actions (`.github/workflows/test.yml`):
- On push to `master` and `feature/*` branches
- On pull requests to `master`
- Uses Bun runtime
- Installs only Chromium browser for speed
- Uploads test reports and screenshots on failure

## 🚀 Deployment

### Cloudflare Pages

The site is automatically deployed to Cloudflare Pages:

1. **Connect Repository:**
   - Link your GitHub repo to Cloudflare Pages
   - Set production branch to `master`

2. **Build Configuration:**
   ```
   Build command: bun run build
   Build output directory: dist
   Root directory: (leave empty)
   ```

3. **Environment Variables:**
   - `PUBLIC_WORKER_ENDPOINT`: Your Cloudflare Worker URL
   - Example: `https://kooki-waitlist.your-subdomain.workers.dev`

4. **Automatic Deployments:**
   - Push to `master` → Production deployment
   - Pull requests → Preview deployments

### Custom Domain Setup

1. Add custom domain in Cloudflare Pages settings
2. Update `site` in `astro.config.mjs`:
   ```javascript
   export default defineConfig({
     site: 'https://kooki.social',
     // ...
   });
   ```
3. Update `canonicalUrl` in `src/components/SEO.astro` if needed

### Cloudflare Worker Deployment

Deploy the waitlist API worker:

```bash
bun run worker:deploy
```

**Post-deployment:**
1. Note the worker URL
2. Add URL to frontend as `PUBLIC_WORKER_ENDPOINT`
3. Configure worker routes in `wrangler.toml` (optional)

## 🔍 Troubleshooting

### Common Issues

#### "Module not found" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
bun install
```

#### Dev server won't start
```bash
# Kill existing processes
pkill -f "astro dev"

# Try again
bun run dev
```

#### Tests failing locally
```bash
# Install Playwright browsers
bunx playwright install chromium

# Run tests with debug output
bun run test:debug
```

#### Worker deployment fails
```bash
# Verify you're logged in
bunx wrangler whoami

# If not logged in
bunx wrangler login

# Check wrangler.toml configuration
```

#### Database not found error
```bash
# List your D1 databases
bunx wrangler d1 list

# Verify database_id matches wrangler.toml
```

### Performance Issues

If the site feels slow:
1. Check image sizes in `src/assets/` - compress large images
2. Verify fonts are loading with `preconnect`
3. Check browser console for JavaScript errors
4. Use Lighthouse to identify bottlenecks

### Build Errors

If `bun run build` fails:
1. Check Astro syntax in `.astro` files
2. Verify all imports resolve correctly
3. Look for TypeScript errors in components
4. Clear `.astro` cache: `rm -rf .astro/`

## 📊 Database Management

### Query Waitlist Entries

```bash
# View all entries
bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT * FROM waitlist ORDER BY created_at DESC;"

# Count total signups
bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT COUNT(*) as total FROM waitlist;"

# Filter by user type
bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT * FROM waitlist WHERE type = 'creator';"
```

### Export Data

```bash
# Export to JSON
bunx wrangler d1 execute kooki-waitlist-db --remote --command "SELECT * FROM waitlist;" --json > waitlist-export.json
```

### Delete Test Data

```bash
# Remove specific email
bunx wrangler d1 execute kooki-waitlist-db --remote --command "DELETE FROM waitlist WHERE email = 'test@example.com';"

# Clear all data (careful!)
bunx wrangler d1 execute kooki-waitlist-db --remote --command "DELETE FROM waitlist;"
```

## 📝 Environment Variables

### Frontend (Astro)

No environment variables required for basic functionality.

**Optional:**
- `PUBLIC_WORKER_ENDPOINT` - Cloudflare Worker URL for waitlist submissions

Add to `.env` (not committed to Git):
```bash
PUBLIC_WORKER_ENDPOINT=https://kooki-waitlist.your-subdomain.workers.dev
```

### Worker (Cloudflare)

Required bindings (configured in `wrangler.toml`):
- `DB` - D1 database binding
- `RATE_LIMIT` - KV namespace binding

**Optional secrets** (set via Wrangler CLI):
- `RESEND_API_KEY` - Resend API key for email notifications
- `ADMIN_EMAIL` - Email address to receive notifications

Add secrets:
```bash
bunx wrangler secret put RESEND_API_KEY
bunx wrangler secret put ADMIN_EMAIL
```

## 🤝 Contributing

### Development Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and test locally:
   ```bash
   bun run dev
   bun run test
   ```

3. Build to verify no errors:
   ```bash
   bun run build
   ```

4. Commit and push:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin feature/your-feature-name
   ```

5. Create a pull request to `master`

### Code Style

- Use consistent formatting (Prettier recommended)
- Follow Astro component conventions
- Use Tailwind utility classes (avoid inline styles)
- Write meaningful commit messages
- Add tests for new features

## 📄 License

Copyright © 2025 Kooki. All rights reserved.

---

**Built with** [Astro](https://astro.build) • **Styled with** [Tailwind CSS](https://tailwindcss.com) • **Powered by** [Cloudflare](https://cloudflare.com)
