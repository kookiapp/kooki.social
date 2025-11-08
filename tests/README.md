# E2E Tests

End-to-end tests for the Kooki landing page using Playwright.

## Test Coverage

### Landing Page Tests (`landing.spec.ts`)
- ✅ Page loads with correct title and structure
- ✅ All key sections present (Hero, Features, How It Works, etc.)
- ✅ SEO meta tags (description, Open Graph, Twitter Cards)
- ✅ Images have alt text
- ✅ External links open in new tab with security attributes

### Navigation Tests (`navigation.spec.ts`)
- ✅ Desktop navigation displays correctly
- ✅ Navigation links scroll to sections
- ✅ Sticky navigation works
- ✅ Mobile hamburger menu toggles
- ✅ Mobile menu closes on ESC key

### Modal Tests (`modal.spec.ts`)
- ✅ Modal opens from CTA buttons
- ✅ Modal closes on X button, ESC key, backdrop click
- ✅ Body scroll prevention when modal is open
- ✅ Proper ARIA attributes

### Form Tests (`form.spec.ts`)
- ✅ All form fields display
- ✅ Email validation
- ✅ User type selection required
- ✅ Loading states during submission
- ✅ Success flow with mocked API
- ✅ Error handling (duplicate email, rate limit, network error)
- ✅ Fields disabled while submitting

### Responsive Tests (`responsive.spec.ts`)
- ✅ Renders correctly on mobile, tablet, desktop
- ✅ Hero layout adapts to viewport
- ✅ Navigation switches to hamburger on mobile
- ✅ Features grid adapts
- ✅ Images are responsive
- ✅ Text is readable

### Accessibility Tests (`accessibility.spec.ts`)
- ✅ Proper document structure (lang, headings)
- ✅ Keyboard navigation works
- ✅ Buttons have accessible names
- ✅ Form inputs have labels
- ✅ Modal focus management
- ✅ Links have descriptive text
- ✅ Images have meaningful alt text
- ✅ prefers-reduced-motion respected
- ✅ Focus indicators visible

## Running Tests

### Install Dependencies
```bash
bun install
bunx playwright install --with-deps chromium
```

### Run All Tests
```bash
bun run test
```

### Run Tests in UI Mode (Interactive)
```bash
bun run test:ui
```

### Run Tests in Headed Mode (See Browser)
```bash
bun run test:headed
```

### Debug Tests
```bash
bun run test:debug
```

### View Test Report
```bash
bun run test:report
```

## Run Specific Test Files
```bash
# Run only navigation tests
bunx playwright test tests/navigation.spec.ts

# Run only form tests
bunx playwright test tests/form.spec.ts

# Run tests matching a pattern
bunx playwright test --grep "modal"
```

## Configuration

Tests are configured in `playwright.config.ts`:
- **Base URL:** `http://localhost:4321` (auto-starts dev server)
- **Browsers:** Chromium (desktop + mobile)
- **Reporters:** HTML locally, GitHub Actions in CI
- **Screenshots:** On failure
- **Traces:** On first retry

## CI/CD

Tests run automatically in GitHub Actions:
- **On push** to `main` and `feature/*` branches
- **On pull requests** to `main`
- Test reports and screenshots uploaded as artifacts

See `.github/workflows/test.yml` for configuration.

## Writing New Tests

1. Create a new `.spec.ts` file in the `tests/` directory
2. Import test utilities:
   ```typescript
   import { test, expect } from '@playwright/test';
   ```
3. Write test suites using `test.describe()` and `test()`
4. Use `page.goto('/')` to navigate
5. Use locators and assertions from Playwright

### Example Test
```typescript
test('my feature works', async ({ page }) => {
  await page.goto('/');
  await page.click('button:has-text("Click Me")');
  await expect(page.locator('text=Success')).toBeVisible();
});
```

## Best Practices

1. **Use Semantic Locators:** Prefer `text=`, `role=`, `aria-label` over CSS selectors
2. **Mock API Calls:** Use `page.route()` to mock Worker endpoints  
3. **Use Auto-waiting:** Playwright automatically waits for elements - avoid `waitForTimeout`
4. **Test User Flows:** Test complete user journeys, not just individual elements
5. **Check Accessibility:** Include ARIA attributes and keyboard navigation in tests

## Troubleshooting

### Tests Fail Locally (WSL)
If you see browser dependency errors in WSL, install system dependencies:
```bash
sudo npx playwright install-deps
```

Or run tests in CI where dependencies are pre-installed.

### Tests Timeout
Increase timeout in test:
```typescript
test('slow test', async ({ page }) => {
  test.setTimeout(60000); // 60 seconds
  // ...
});
```

### View Trace Files
If a test fails with trace:
```bash
bunx playwright show-trace trace.zip
```

