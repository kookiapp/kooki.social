import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('desktop navigation is visible', async ({ page }) => {
    await page.goto('/');
    
    // Check logo
    await expect(page.locator('nav img[alt*="Kooki"]')).toBeVisible();
    
    // Check nav links
    await expect(page.locator('nav a:has-text("How It Works")')).toBeVisible();
    await expect(page.locator('nav a:has-text("Features")')).toBeVisible();
    await expect(page.locator('nav a:has-text("About")')).toBeVisible();
    
    // Check CTA button
    await expect(page.locator('nav button:has-text("Join Waitlist")')).toBeVisible();
  });

  test('navigation links scroll to sections', async ({ page }) => {
    await page.goto('/');
    
    // Get initial scroll position
    const initialScroll = await page.evaluate(() => window.scrollY);
    
    // Click "How It Works" link
    await page.click('nav a:has-text("How It Works")');
    
    // Wait for scroll to happen
    await page.waitForFunction(() => window.scrollY > 100, { timeout: 3000 });
    
    // Check that we scrolled
    const scrollY = await page.evaluate(() => window.scrollY);
    expect(scrollY).toBeGreaterThan(initialScroll + 100);
  });

  test('sticky navigation works', async ({ page }) => {
    await page.goto('/');
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 800));
    // Wait removed - using Playwright auto-waiting
    
    // Navigation should still be visible (sticky)
    await expect(page.locator('nav')).toBeVisible();
  });

  test.describe('Mobile Navigation', () => {
    test.use({ viewport: { width: 375, height: 667 } });

    test('mobile menu toggles correctly', async ({ page }) => {
      await page.goto('/');
      
      // Mobile menu should be hidden initially
      const mobileMenu = page.locator('[x-show="mobileMenuOpen"]');
      await expect(mobileMenu).toBeHidden();
      
      // Click hamburger button
      await page.click('button[aria-label="Toggle menu"]');
      
      // Wait for Alpine.js to toggle
      // Wait removed - using Playwright auto-waiting
      
      // Mobile menu should now be visible
      await expect(mobileMenu).toBeVisible();
      
      // Check menu items are visible
      await expect(page.locator('[x-show="mobileMenuOpen"] a:has-text("How It Works")')).toBeVisible();
      
      // Click close button or menu item
      await page.click('[x-show="mobileMenuOpen"] a:has-text("How It Works")');
      
      // Wait for close animation
      // Wait removed - using Playwright auto-waiting
      
      // Menu should be hidden again
      await expect(mobileMenu).toBeHidden();
    });

    test('mobile menu closes on escape', async ({ page }) => {
      await page.goto('/');
      
      // Open mobile menu
      await page.click('button[aria-label="Toggle menu"]');
      // Wait removed - using Playwright auto-waiting
      
      const mobileMenu = page.locator('[x-show="mobileMenuOpen"]');
      await expect(mobileMenu).toBeVisible();
      
      // Press Escape
      await page.keyboard.press('Escape');
      // Wait removed - using Playwright auto-waiting
      
      // Menu should be closed
      await expect(mobileMenu).toBeHidden();
    });
  });
});

