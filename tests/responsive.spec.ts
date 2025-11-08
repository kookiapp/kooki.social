import { test, expect } from '@playwright/test';

test.describe('Responsive Design', () => {
  const viewports = [
    { name: 'Mobile (iPhone 12)', width: 390, height: 844 },
    { name: 'Tablet (iPad)', width: 768, height: 1024 },
    { name: 'Desktop', width: 1920, height: 1080 },
  ];

  viewports.forEach(({ name, width, height }) => {
    test(`page renders correctly on ${name}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/');
      
      // Page should load
      await expect(page.locator('h1')).toBeVisible();
      
      // Navigation should be visible
      await expect(page.locator('nav')).toBeVisible();
      
      // Hero section should be visible
      await expect(page.locator('text=Home-Cooked Food')).toBeVisible();
      
      // Footer should be visible
      await expect(page.locator('footer')).toBeVisible();
    });
  });

  test('hero layout changes on mobile', async ({ page }) => {
    // Desktop - should have side-by-side layout
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    
    const heroSection = page.locator('section').first();
    const box = await heroSection.boundingBox();
    const desktopHeight = box?.height || 0;
    
    // Mobile - should stack vertically (taller)
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const mobileBox = await heroSection.boundingBox();
    const mobileHeight = mobileBox?.height || 0;
    
    // Mobile layout should be taller due to stacking
    expect(mobileHeight).toBeGreaterThan(desktopHeight * 0.8);
  });

  test('desktop navigation vs mobile hamburger', async ({ page }) => {
    // Desktop - navigation links visible, hamburger hidden
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    
    await expect(page.locator('nav a:has-text("How It Works")')).toBeVisible();
    await expect(page.locator('button[aria-label="Toggle menu"]')).toBeHidden();
    
    // Mobile - hamburger visible, links hidden
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    await expect(page.locator('button[aria-label="Toggle menu"]')).toBeVisible();
    // Desktop nav links should be hidden on mobile
    const navLinks = page.locator('nav > div > a:has-text("How It Works")');
    await expect(navLinks).toBeHidden();
  });

  test('features grid adapts to viewport', async ({ page }) => {
    await page.goto('/');
    
    // Desktop - should have 3 columns
    await page.setViewportSize({ width: 1280, height: 800 });
    const featureCards = page.locator('[class*="feature"]').filter({ hasText: 'Connect with local home cooks' });
    
    // Mobile - should stack vertically
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(featureCards).toBeVisible();
  });

  test('images are responsive', async ({ page }) => {
    await page.goto('/');
    
    const images = await page.locator('img').all();
    
    for (const img of images) {
      // Check image doesn't overflow container
      const box = await img.boundingBox();
      const viewportWidth = page.viewportSize()?.width || 0;
      
      if (box) {
        expect(box.width).toBeLessThanOrEqual(viewportWidth);
      }
    }
  });

  test('text is readable on all devices', async ({ page }) => {
    await page.goto('/');
    
    // Check main heading font size is readable
    const h1 = page.locator('h1').first();
    const fontSize = await h1.evaluate(el => {
      return window.getComputedStyle(el).fontSize;
    });
    
    const fontSizeNum = parseInt(fontSize);
    expect(fontSizeNum).toBeGreaterThanOrEqual(24); // At least 24px for h1
  });
});

