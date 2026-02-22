import { expect, test } from '@playwright/test';

test.describe('Character directory table', () => {
  test('supports search, filters, and pagination', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('characters-page-title')).toBeVisible();
    await expect(page.getByTestId('characters-table')).toBeVisible();

    const pageIndicator = page.getByTestId('page-indicator');
    await expect(pageIndicator).toContainText(/(Page|Página)\s+1\s+\//);

    const searchInput = page.getByTestId('search-input');
    await searchInput.fill('rick');

    const firstRowName = page.locator('tbody tr td:nth-child(1)').first();
    await expect(firstRowName).toContainText(/rick/i);

    await page.getByTestId('status-filter').selectOption('Alive');
    const statusIcons = page.locator('tbody tr td:nth-child(2) [data-testid="status-icon"]');
    await expect(statusIcons.first()).toHaveAttribute('aria-label', 'Alive');

    await page.getByTestId('gender-filter').selectOption('Male');
    const maleActionButton = page.locator('tbody tr td:nth-child(6) [data-testid="action-button"]').first();
    await expect(maleActionButton).toContainText('Pedir comida');

    await page.getByTestId('gender-filter').selectOption('Female');
    const femaleActionButton = page
      .locator('tbody tr td:nth-child(6) [data-testid="action-button"]')
      .first();
    await expect(femaleActionButton).toContainText('Vamos al spa');

    await searchInput.fill('');
    await page.getByTestId('status-filter').selectOption('all');
    await page.getByTestId('gender-filter').selectOption('all');

    const nextPageButton = page.getByTestId('next-page');
    await expect(nextPageButton).toBeEnabled();
    await nextPageButton.click();

    await expect(pageIndicator).toContainText(/(Page|Página)\s+2\s+\//);
  });

  test('navigates to food and spa pages with selected character info', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('gender-filter').selectOption('Male');
    const maleRowName = page.locator('tbody tr td:nth-child(1)').first();
    const maleName = (await maleRowName.textContent())?.trim() ?? '';

    await page.locator('tbody tr td:nth-child(6) [data-testid="action-button"]').first().click();
    await expect(page).toHaveURL(/\/actions\/food\//);
    await expect(page.getByTestId('action-title')).toContainText('Solicitud de comida');
    await expect(page.getByTestId('action-character-name')).toContainText(maleName);

    await page.getByTestId('back-to-table').click();
    await expect(page).toHaveURL(/\/characters$/);

    await page.getByTestId('gender-filter').selectOption('Female');
    const femaleRowName = page.locator('tbody tr td:nth-child(1)').first();
    const femaleName = (await femaleRowName.textContent())?.trim() ?? '';

    await page.locator('tbody tr td:nth-child(6) [data-testid="action-button"]').first().click();
    await expect(page).toHaveURL(/\/actions\/spa\//);
    await expect(page.getByTestId('action-title')).toContainText('Reserva de spa');
    await expect(page.getByTestId('action-character-name')).toContainText(femaleName);
  });

  test('switches language to english and updates key labels', async ({ page }) => {
    await page.goto('/');

    await page.getByTestId('language-selector').selectOption('en');

    await expect(page.getByRole('link', { name: 'Characters' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Orders' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Analytics' })).toBeVisible();

    await expect(page.getByTestId('characters-page-title')).toContainText('Character Directory');
    await expect(page.getByTestId('search-input')).toHaveAttribute(
      'placeholder',
      'Search by character name'
    );
    await expect(page.getByTestId('next-page')).toContainText('Next');

    await page.getByTestId('gender-filter').selectOption('Male');
    const actionButton = page.locator('tbody tr td:nth-child(6) [data-testid="action-button"]').first();
    await expect(actionButton).toContainText('Order food');

    await actionButton.click();
    await expect(page).toHaveURL(/\/actions\/food\//);
    await expect(page.getByTestId('action-title')).toContainText('Food request');
    await expect(page.getByTestId('back-to-table')).toContainText('Back to table');
  });

});
