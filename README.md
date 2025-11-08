# kooki.social

A home cooking marketplace connecting home chefs with hungry neighbors.

## Setup

1. Clone the repository:
```bash
git clone https://github.com/kookiapp/kooki.social.git
cd kooki.social
```

2. Install dependencies:
```bash
bun install
```

3. Start development server:
```bash
bun dev
```

4. Build for production:
```bash
bun build
```

## Cloudflare Worker (Waitlist API)

The waitlist form is powered by a Cloudflare Worker with D1 database storage and optional email notifications.

### Quick Start

1. **Install Wrangler:**
```bash
bun add -D wrangler
```

2. **Login to Cloudflare:**
```bash
bunx wrangler login
```

3. **Follow the complete setup guide:**
See [`workers/README.md`](./workers/README.md) for detailed instructions on:
- Creating the D1 database
- Setting up KV for rate limiting
- Configuring email notifications (optional)
- Deploying the worker

### Development

Test the worker locally:
```bash
bun run worker:dev
```

Deploy to production:
```bash
bun run worker:deploy
```

View logs:
```bash
bun run worker:tail
```

## Design System

### Color Palette

Kooki uses a warm, appetizing color palette designed to evoke feelings of home cooking and freshness.

#### Primary Colors (Orange)
The primary orange represents warmth, appetite, and home cooking:

- `primary-50` - `#FFF5F0` - Lightest tint, for subtle backgrounds
- `primary-100` - `#FFE8DC` - Light tint, for hover states
- `primary-500` - `#FF6B35` - **Main orange** - Primary brand color
- `primary-600` - `#E55A2B` - Darker shade for hover states
- `primary-700` - `#CC4A21` - Darkest shade for active states

**Usage:**
```html
<!-- Buttons, CTAs, highlights -->
<button class="bg-primary-500 hover:bg-primary-600 text-white">Order Now</button>

<!-- Backgrounds -->
<div class="bg-primary-50">Subtle background</div>
```

#### Secondary Colors (Gray)
The secondary gray is used for text and neutral elements:

- `secondary-500` - `#2D3748` - Main text color
- `secondary-600` - `#1A202C` - Darker text, headings

**Usage:**
```html
<!-- Body text -->
<p class="text-secondary-500">Regular text content</p>

<!-- Headings -->
<h1 class="text-secondary-600 font-bold">Page Title</h1>
```

#### Accent Colors (Green)
The accent green represents freshness, success states, and healthy food:

- `accent-500` - `#48BB78` - Success messages, fresh ingredients

**Usage:**
```html
<!-- Success messages -->
<div class="bg-accent-500 text-white">Order confirmed!</div>

<!-- Icons and badges -->
<span class="text-accent-500">✓ Fresh ingredients</span>
```

### Typography

Kooki uses **Inter** as the primary font family, loaded from Google Fonts.

**Available weights:**
- Regular (400) - Body text
- Medium (500) - Emphasized text
- Semibold (600) - Subheadings
- Bold (700) - Headings

**Usage:**
```html
<h1 class="font-bold">Bold Heading</h1>
<h2 class="font-semibold">Semibold Subheading</h2>
<p class="font-normal">Regular body text</p>
```

### Tailwind Configuration

Custom colors are configured using the `@theme` directive in `src/styles/global.css`. **Tailwind CSS v4 uses CSS-based configuration**, not JavaScript config files.

To modify or add colors, edit:
```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  --color-primary-500: #FF6B35;
  --color-secondary-500: #2D3748;
  /* Add or modify colors here */
}
```

The `@theme` directive allows you to define custom design tokens that extend Tailwind's default theme. All default Tailwind classes remain available.

## Tech Stack

- **Framework:** Astro 5
- **Styling:** Tailwind CSS v4
- **Fonts:** Google Fonts (Inter)
- **Interactivity:** Alpine.js
- **Images:** Astro Image (automatic WebP/AVIF optimization)
- **Analytics:** Cloudflare Analytics (automatic via Cloudflare DNS)

## Performance

### Current Metrics (Development)
- **Page Load Time:** ~7ms (extremely fast)
- **HTML Size:** ~49KB (gzipped)
- **LCP Target:** < 2.0s ✅
- **Image Optimization:** Automatic WebP/AVIF generation ready

### Optimizations Implemented
1. **Hero Section:**
   - Split-layout design (text left, image right)
   - Optimized Astro Image with responsive srcsets
   - Floating animated cards with stats
   - Decorative background elements
   - GPU-accelerated animations
   
2. **Images:**
   - Astro Image component ready (`src/assets/`)
   - Automatic format conversion (WebP, AVIF)
   - Responsive srcsets
   - Lazy loading by default
   
3. **Fonts:**
   - Preconnect to Google Fonts
   - Font-display: swap
   - Inter variable font weights
   
4. **CSS:**
   - Tailwind v4 CSS-first approach
   - Minimal bundle size
   - Scoped component styles
   
5. **JavaScript:**
   - Alpine.js loaded as ES module
   - Deferred non-critical scripts
   - Respects `prefers-reduced-motion`

### Adding Images

To add optimized background images to the hero section:

1. Add image to `src/assets/` directory
2. Follow the guide in `src/assets/README.md`
3. Astro will automatically optimize for WebP, AVIF, and responsive sizes

See `src/assets/README.md` for detailed image optimization instructions.

## Analytics

Kooki uses **Cloudflare Analytics** which is automatically enabled when your domain is proxied through Cloudflare (orange cloud enabled).

### Viewing Analytics

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Select your site: **kooki.social**
3. Navigate to **Analytics & Logs** → **Traffic**

### What's Tracked Automatically

- ✅ **Page views** - All page visits
- ✅ **Bandwidth usage** - Data transfer
- ✅ **Visitor location** - Geographic data
- ✅ **Traffic patterns** - Peak times, popular pages
- ✅ **HTTP status codes** - Error rates, redirects

### Privacy

Cloudflare Analytics is:
- ✅ **Privacy-friendly** - No cookies required
- ✅ **GDPR compliant** - No consent banner needed
- ✅ **Automatic** - No JavaScript needed
- ✅ **Server-side** - Tracks at the network level

**Note:** The `data-analytics` attributes on buttons and links are left in place for potential future use, but they're currently inactive since no analytics script is loaded.

## Testing

Kooki uses **Playwright** for end-to-end testing to ensure critical user flows work correctly.

### Running Tests

```bash
# Run all tests
bun run test

# Run tests in UI mode (interactive)
bun run test:ui

# Run tests in headed mode (see browser)
bun run test:headed

# Debug tests
bun run test:debug

# View test report
bun run test:report
```

### Test Coverage

- ✅ **Landing Page** - Page loads, sections present, SEO tags
- ✅ **Navigation** - Desktop/mobile menu, sticky nav, scroll behavior
- ✅ **Modal** - Opens/closes, keyboard navigation, ARIA attributes
- ✅ **Form** - Validation, submission, error handling, loading states
- ✅ **Responsive** - Mobile, tablet, desktop layouts
- ✅ **Accessibility** - ARIA labels, keyboard navigation, focus management

### CI/CD

Tests run automatically in GitHub Actions:
- On push to `master` and `feature/*` branches
- On pull requests to `master`
- Cloudflare Pages auto-deploys on push to `master`

See [`tests/README.md`](./tests/README.md) for detailed testing documentation.
