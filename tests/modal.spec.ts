import { test, expect } from '@playwright/test';

test.describe('Waitlist Modal', () => {
  test('modal opens from hero CTA', async ({ page }) => {
    await page.goto('/');
    
    // Modal should be hidden initially
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeHidden();
    
    // Click hero CTA button
    await page.click('text=Join the Waitlist').first();
    
    // Wait for Alpine.js transition
    await page.waitForTimeout(300);
    
    // Modal should be visible
    await expect(modal).toBeVisible();
    
    // Check modal content
    await expect(page.locator('[role="dialog"] h2')).toBeVisible();
    await expect(page.locator('[role="dialog"] input[type="email"]')).toBeVisible();
  });

  test('modal opens from navigation CTA', async ({ page }) => {
    await page.goto('/');
    
    // Click nav CTA button
    await page.click('nav button:has-text("Join Waitlist")');
    
    // Wait for transition
    await page.waitForTimeout(300);
    
    // Modal should be visible
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
  });

  test('modal closes on X button click', async ({ page }) => {
    await page.goto('/');
    
    // Open modal
    await page.click('text=Join the Waitlist').first();
    await page.waitForTimeout(300);
    
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    
    // Click close button
    await page.click('[role="dialog"] button[aria-label="Close modal"]');
    await page.waitForTimeout(300);
    
    // Modal should be hidden
    await expect(modal).toBeHidden();
  });

  test('modal closes on Escape key', async ({ page }) => {
    await page.goto('/');
    
    // Open modal
    await page.click('text=Join the Waitlist').first();
    await page.waitForTimeout(300);
    
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    
    // Press Escape
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    
    // Modal should be hidden
    await expect(modal).toBeHidden();
  });

  test('modal closes on backdrop click', async ({ page }) => {
    await page.goto('/');
    
    // Open modal
    await page.click('text=Join the Waitlist').first();
    await page.waitForTimeout(300);
    
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible();
    
    // Click backdrop (outside modal content)
    await page.locator('.modal-container').click({ position: { x: 5, y: 5 } });
    await page.waitForTimeout(300);
    
    // Modal should be hidden
    await expect(modal).toBeHidden();
  });

  test('modal prevents body scroll when open', async ({ page }) => {
    await page.goto('/');
    
    // Check body can scroll initially
    const initialOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(initialOverflow).not.toBe('hidden');
    
    // Open modal
    await page.click('text=Join the Waitlist').first();
    await page.waitForTimeout(300);
    
    // Body overflow should be hidden
    const openOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(openOverflow).toBe('hidden');
    
    // Close modal
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    
    // Body overflow should be restored
    const closedOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(closedOverflow).not.toBe('hidden');
  });

  test('modal has correct ARIA attributes', async ({ page }) => {
    await page.goto('/');
    
    // Open modal
    await page.click('text=Join the Waitlist').first();
    await page.waitForTimeout(300);
    
    const modal = page.locator('[role="dialog"]');
    
    // Check ARIA attributes
    await expect(modal).toHaveAttribute('aria-modal', 'true');
    
    // Check aria-labelledby points to title
    const labelledBy = await modal.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    
    // Title should exist with that ID
    await expect(page.locator(`#${labelledBy}`)).toBeVisible();
  });
});

