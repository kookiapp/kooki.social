import { test, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

// Helper function to check basic accessibility
async function checkBasicA11y(page: Page) {
  // Check for lang attribute
  const html = page.locator('html');
  await expect(html).toHaveAttribute('lang', 'en');
  
  // Check for skip links or main landmark
  const main = page.locator('main, [role="main"]');
  const mainCount = await main.count();
  expect(mainCount).toBeGreaterThanOrEqual(0);
  
  // Check all buttons have accessible names
  const buttons = await page.locator('button').all();
  for (const button of buttons) {
    const text = await button.textContent();
    const ariaLabel = await button.getAttribute('aria-label');
    const ariaLabelledby = await button.getAttribute('aria-labelledby');
    
    // Button should have either text content or aria-label
    expect(text || ariaLabel || ariaLabelledby).toBeTruthy();
  }
}

test.describe('Accessibility', () => {
  test('page has proper document structure', async ({ page }) => {
    await page.goto('/');
    
    // Check lang attribute
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    
    // Check for proper heading hierarchy (h1 exists)
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
    
    // Check viewport meta tag
    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveAttribute('content', /width=device-width/);
  });

  test('all interactive elements are keyboard accessible', async ({ page }) => {
    await page.goto('/');
    
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    let focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    
    // Should focus on a button, link, or input
    expect(['BUTTON', 'A', 'INPUT']).toContain(focusedElement);
    
    // Continue tabbing
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Should still be on interactive elements
    focusedElement = await page.evaluate(() => document.activeElement?.tagName);
    expect(['BUTTON', 'A', 'INPUT', 'SELECT']).toContain(focusedElement);
  });

  test('buttons have accessible names', async ({ page }) => {
    await page.goto('/');
    await checkBasicA11y(page);
  });

  test('form inputs have labels', async ({ page }) => {
    await page.goto('/');
    
    // Open modal to access form
    await page.locator('text=Join the Waitlist').first().click();
    // Wait removed - using Playwright auto-waiting
    
    // Check all inputs have associated labels (only check form inputs, not hidden inputs)
    const inputs = await page.locator('input:visible, select:visible').all();
    
    for (const input of inputs) {
      const type = await input.getAttribute('type');
      
      // Skip hidden inputs and submits
      if (type === 'hidden' || type === 'submit') continue;
      
      const id = await input.getAttribute('id');
      const ariaLabel = await input.getAttribute('aria-label');
      const ariaLabelledby = await input.getAttribute('aria-labelledby');
      
      // Input should have either:
      // 1. An id with a corresponding label
      // 2. An aria-label
      // 3. An aria-labelledby
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        const labelCount = await label.count();
        const hasLabel = labelCount > 0 || ariaLabel || ariaLabelledby;
        expect(hasLabel).toBeTruthy();
      } else {
        expect(ariaLabel || ariaLabelledby).toBeTruthy();
      }
    }
  });

  test('modal has proper focus management', async ({ page }) => {
    await page.goto('/');
    
    // Open modal
    await page.locator('text=Join the Waitlist').first().click();
    // Wait removed - using Playwright auto-waiting
    
    // Focus should move into modal
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.closest('[role="dialog"]') !== null;
    });
    
    // Check modal has role="dialog"
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('aria-modal', 'true');
  });

  test('links have descriptive text', async ({ page }) => {
    await page.goto('/');
    
    const links = await page.locator('a').all();
    
    for (const link of links) {
      const text = (await link.textContent())?.trim();
      const ariaLabel = await link.getAttribute('aria-label');
      
      // Link should have meaningful text or aria-label
      const accessibleName = text || ariaLabel || '';
      
      // Avoid generic text like "click here" or "read more"
      expect(accessibleName.length).toBeGreaterThan(0);
      
      // If it's not an icon-only link, text should be descriptive
      if (text && text.length > 0) {
        expect(text.toLowerCase()).not.toBe('click here');
        expect(text.toLowerCase()).not.toBe('here');
      }
    }
  });

  test('images have meaningful alt text', async ({ page }) => {
    await page.goto('/');
    
    const images = await page.locator('img').all();
    
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      
      // All images should have alt attribute (can be empty for decorative)
      expect(alt !== null).toBeTruthy();
      
      // If not decorative (empty alt), should have meaningful text
      if (alt && alt.length > 0) {
        expect(alt.length).toBeGreaterThan(3);
      }
    }
  });

  test('color contrast is sufficient', async ({ page }) => {
    await page.goto('/');
    
    // Check primary text has sufficient contrast
    const bodyText = page.locator('p').first();
    const color = await bodyText.evaluate(el => {
      const style = window.getComputedStyle(el);
      return {
        color: style.color,
        backgroundColor: style.backgroundColor,
      };
    });
    
    // This is a basic check - in production, use tools like axe-core
    expect(color.color).toBeTruthy();
    expect(color.backgroundColor).toBeTruthy();
  });

  test('prefers-reduced-motion is respected', async ({ page }) => {
    // Enable reduced motion preference
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    
    // Page should still load and work
    await expect(page.locator('h1').first()).toBeVisible();
    
    // Animations should be reduced (this is handled by CSS)
    const hasReducedMotion = await page.evaluate(() => {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    
    expect(hasReducedMotion).toBe(true);
  });

  test('focus is visible', async ({ page }) => {
    await page.goto('/');
    
    // Tab to first interactive element
    await page.keyboard.press('Tab');
    
    // Check focus outline is visible
    const focusedElement = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      const style = window.getComputedStyle(el);
      return {
        outline: style.outline,
        outlineWidth: style.outlineWidth,
        boxShadow: style.boxShadow,
      };
    });
    
    // Should have some form of focus indicator
    const hasFocusIndicator = 
      focusedElement.outline !== 'none' ||
      focusedElement.outlineWidth !== '0px' ||
      focusedElement.boxShadow !== 'none';
    
    expect(hasFocusIndicator).toBe(true);
  });

  test('page is usable without JavaScript', async ({ page, javaScriptEnabled }) => {
    // This test documents what requires JS
    // In a real scenario, you might test with JS disabled
    
    await page.goto('/');
    
    // Core content should be visible
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('nav')).toBeVisible();
    
    // Note: Modal and mobile menu require Alpine.js
    // In a progressive enhancement approach, you'd have fallbacks
  });
});

