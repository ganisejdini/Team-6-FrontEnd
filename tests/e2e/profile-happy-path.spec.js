import { test, expect } from '@playwright/test';

test('Frontend 2 happy path: update and persist profile information', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('heading', { name: 'Your PinStory' })).toBeVisible();
  await page.getByRole('link', { name: 'Profile' }).click();

  await expect(
    page.getByRole('heading', { name: 'Personal information' }),
  ).toBeVisible();

  const nationality = `Greek-${Date.now()}`;
  await page.getByLabel('Nationality').fill(nationality);
  await page.getByRole('button', { name: 'Save profile' }).click();

  await expect(page.getByRole('status')).toContainText(
    'Personal Information saved successfully',
  );

  await page.reload();
  await expect(page.getByLabel('Nationality')).toHaveValue(nationality);
});
