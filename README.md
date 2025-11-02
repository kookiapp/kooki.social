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
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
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
