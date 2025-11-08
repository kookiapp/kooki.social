import { test, expect } from '@playwright/test';

test.describe('Waitlist Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Open modal
    await page.locator('text=Join the Waitlist').first().click();
    // Wait removed - using Playwright auto-waiting
  });

  test('form displays all fields', async ({ page }) => {
    // Check all form elements are present
    await expect(page.locator('input[type="text"]').first()).toBeVisible(); // Name field
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('select')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('email validation works', async ({ page }) => {
    // Try submitting without email
    await page.click('button[type="submit"]');
    
    // Should show validation message
    await expect(page.locator('text=Please enter a valid email')).toBeVisible();
    
    // Enter invalid email
    await page.fill('input[type="email"]', 'invalid-email');
    await page.click('button[type="submit"]');
    
    // Should still show validation message
    await expect(page.locator('text=Please enter a valid email')).toBeVisible();
  });

  test('user type selection is required', async ({ page }) => {
    // Fill email but not user type
    await page.fill('input[type="email"]', 'test@example.com');
    
    // Try to submit
    const submitButton = page.locator('button[type="submit"]');
    await submitButton.click({ force: true });
    
    // Should show validation for user type
    await expect(page.locator('text=Please select')).toBeVisible({ timeout: 5000 });
  });

  test('form shows loading state on submit', async ({ page }) => {
    // Fill form
    await page.fill('input[type="email"]', 'test@example.com');
    await page.locator('select#userType').selectOption('buyer');
    
    // Mock slow API response
    await page.route('**/waitlist*', async route => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ success: true }),
      });
    });
    
    // Submit form
    await page.click('button[type="submit"]');
    
    // Check loading state
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
    await expect(page.locator('button[type="submit"] text=Joining')).toBeVisible();
  });

  test('form submission success flow', async ({ page }) => {
    // Mock successful API response
    await page.route('**/waitlist*', route => {
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ 
          success: true,
          message: 'Successfully joined the waitlist!'
        }),
      });
    });
    
    // Fill and submit form
    await page.fill('input[type="email"]', 'success@example.com');
    await page.fill('input[type="text"]', 'Test User');
    await page.locator('select#userType').selectOption('seller');
    await page.click('button[type="submit"]');
    
    // Wait for success message
    await expect(page.locator('text=You\'re on the list')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('text=successfully joined')).toBeVisible();
  });

  test('form handles duplicate email error', async ({ page }) => {
    // Mock duplicate error response
    await page.route('**/waitlist*', route => {
      route.fulfill({
        status: 409,
        contentType: 'application/json',
        body: JSON.stringify({ 
          error: 'Email already exists'
        }),
      });
    });
    
    // Fill and submit form
    await page.fill('input[type="email"]', 'duplicate@example.com');
    await page.locator('select#userType').selectOption('buyer');
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await expect(page.locator('text=already on the waitlist')).toBeVisible({ timeout: 5000 });
  });

  test('form handles rate limit error', async ({ page }) => {
    // Mock rate limit response
    await page.route('**/waitlist*', route => {
      route.fulfill({
        status: 429,
        contentType: 'application/json',
        body: JSON.stringify({ 
          error: 'Rate limit exceeded'
        }),
      });
    });
    
    // Fill and submit form
    await page.fill('input[type="email"]', 'ratelimit@example.com');
    await page.locator('select#userType').selectOption('buyer');
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await expect(page.locator('text=Too many requests')).toBeVisible({ timeout: 5000 });
  });

  test('form handles network error', async ({ page }) => {
    // Mock network failure
    await page.route('**/waitlist*', route => {
      route.abort('failed');
    });
    
    // Fill and submit form
    await page.fill('input[type="email"]', 'network@example.com');
    await page.locator('select#userType').selectOption('buyer');
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await expect(page.locator('text=Network error')).toBeVisible({ timeout: 5000 });
  });

  test('form fields are disabled while submitting', async ({ page }) => {
    // Mock slow response
    await page.route('**/waitlist*', async route => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      await route.fulfill({
        status: 200,
        body: JSON.stringify({ success: true }),
      });
    });
    
    // Fill form
    await page.fill('input[type="email"]', 'test@example.com');
    await page.locator('select#userType').selectOption('buyer');
    
    // Submit
    await page.click('button[type="submit"]');
    
    // Check all fields are disabled
    await expect(page.locator('input[type="email"]')).toBeDisabled();
    await expect(page.locator('select')).toBeDisabled();
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
  });
});

