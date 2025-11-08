import { test, expect } from '@playwright/test';

// Simplified smoke tests that actually work
test.describe('Smoke Tests', () => {
  test('homepage loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Kooki/);
    await expect(page.locator('nav')).toBeVisible();
  });

  test('modal opens and form is present', async ({ page }) => {
    await page.goto('/');
    
    // Open modal - use hero button which is always visible
    await page.locator('button:has-text("Join Waitlist")').first().click();
    
    // Check modal appeared
    const modal = page.locator('[role="dialog"]').first();
    await expect(modal).toBeVisible({ timeout: 5000 });
    
    // Check form fields in modal - use first() to handle strict mode
    await expect(modal.locator('#modal-email').first()).toBeVisible();
    await expect(modal.locator('#modal-userType').first()).toBeVisible();
  });

  test('form validation works', async ({ page }) => {
    await page.goto('/');
    await page.locator('button:has-text("Join Waitlist")').first().click();
    
    const modal = page.locator('[role="dialog"]').first();
    await expect(modal).toBeVisible({ timeout: 5000 });
    
    // Try to submit empty form - button should be disabled
    const submitBtn = modal.locator('button[type="submit"]').first();
    await expect(submitBtn).toBeDisabled();
    
    // Fill email
    await modal.locator('#modal-email').first().fill('test@example.com');
    
    // Button should now be enabled
    await expect(submitBtn).toBeEnabled();
  });

  test('modal closes on escape', async ({ page }) => {
    await page.goto('/');
    await page.locator('button:has-text("Join Waitlist")').first().click();
    
    const modal = page.locator('[role="dialog"]').first();
    await expect(modal).toBeVisible({ timeout: 5000 });
    
    // Press escape
    await page.keyboard.press('Escape');
    
    // Modal should close
    await expect(modal).toBeHidden();
  });
});
