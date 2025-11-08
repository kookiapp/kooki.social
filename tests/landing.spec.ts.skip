import { test, expect } from '@playwright/test';

test.describe('Landing Page', () => {
  test('page loads correctly', async ({ page }) => {
    await page.goto('/');
    
    // Check title
    await expect(page).toHaveTitle(/Kooki/);
    
    // Check main heading is visible
    await expect(page.locator('h1')).toBeVisible();
    
    // Check navigation is present
    await expect(page.locator('nav')).toBeVisible();
  });

  test('page has all key sections', async ({ page }) => {
    await page.goto('/');
    
    // Hero section
    await expect(page.locator('text=Home-Cooked Food')).toBeVisible();
    
    // Problem statement
    await expect(page.locator('text=Restaurant markups')).toBeVisible();
    
    // Features section
    await expect(page.locator('text=Connect with local home cooks')).toBeVisible();
    
    // How it works
    await expect(page.locator('text=Browse & Discover')).toBeVisible();
    
    // Social proof
    await expect(page.locator('text=What Our Early Users Say')).toBeVisible();
    
    // Footer
    await expect(page.locator('footer')).toBeVisible();
  });

  test('page is SEO optimized', async ({ page }) => {
    await page.goto('/');
    
    // Check meta description
    const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDescription).toBeTruthy();
    expect(metaDescription?.length).toBeGreaterThan(50);
    
    // Check Open Graph tags
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
    
    // Check Twitter Card tags
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });

  test('images have alt text', async ({ page }) => {
    await page.goto('/');
    
    // Get all images
    const images = await page.locator('img').all();
    
    // Check each image has alt text
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
    }
  });

  test('external links open in new tab', async ({ page }) => {
    await page.goto('/');
    
    // Check social media links in footer
    const socialLinks = await page.locator('footer a[href^="https://twitter.com"], footer a[href^="https://instagram.com"]').all();
    
    for (const link of socialLinks) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
  });
});

