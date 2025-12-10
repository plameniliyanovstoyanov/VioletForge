import { test, expect } from '@playwright/test';

test('star a country, add a note, reload and keep data', async ({ page }) => {
  await page.goto('/');

  const countryName = 'France';

  await page.getByPlaceholder('Search by country name...').fill(countryName);

  await page.getByText(countryName, { exact: true }).first().click();

  await expect(page.getByRole('heading', { name: countryName })).toBeVisible();

  const favouriteButton = page.getByRole('button', { name: /star this country/i }).first();
  await favouriteButton.click();

  const noteText = 'Lovely place to visit.';
  const noteField = page.getByPlaceholder('Add a short personal note for this country...');
  await noteField.fill(noteText);

  await page.getByRole('button', { name: 'Close' }).click();
  await page.reload();

  await page.getByPlaceholder('Search by country name...').fill(countryName);
  await page.getByText(countryName, { exact: true }).first().click();

  await expect(page.getByRole('button', { name: /starred/i })).toBeVisible();
  await expect(
    page.getByPlaceholder('Add a short personal note for this country...'),
  ).toHaveValue(noteText);
});