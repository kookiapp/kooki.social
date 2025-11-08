import { test, expect } from '@playwright/test';

// Simplified smoke tests that actually work
test.describe('Smoke Tests', () => {
  test('homepage loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Kooki/);
    await expect(page.locator('nav')).toBeVisible();
  });

  test('modal opens', async ({ page }) => {
    await page.goto('/');
    
    // Find any visible Join Waitlist button and click it
    const joinButton = page.getByRole('button', { name: /join.*waitlist/i }).first();
    await joinButton.click();
    
    // Check modal appeared
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5000 });
  });

  test('modal closes on escape', async ({ page }) => {
    await page.goto('/');
    
    // Click any visible Join Waitlist button
    const joinButton = page.getByRole('button', { name: /join.*waitlist/i }).first();
    await joinButton.click();
    
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5000 });
    
    // Press escape
    await page.keyboard.press('Escape');
    
    // Modal should close
    await expect(modal).toBeHidden();
  });
});
