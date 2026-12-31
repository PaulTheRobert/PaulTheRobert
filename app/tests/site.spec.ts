import { expect, test } from '@playwright/test';

test('homepage, portfolio filtering, case-study navigation and legacy link', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Understanding complex systems. Building better ones.' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Northern California bay/ })).toBeVisible();
  expect(await page.locator('.hero-image img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.getByRole('link', { name: 'Explore my work' }).click();
  await expect(page).toHaveURL(/#\/portfolio$/);
  await expect(page.locator('.study-card')).toHaveCount(4);
  await page.getByRole('button', { name: 'Data engineering', exact: true }).click();
  await expect(page.locator('.study-card')).toHaveCount(2);
  await page.getByRole('link', { name: /A faster reporting process/ }).click();
  await expect(page.getByRole('heading', { name: 'A faster reporting process' })).toBeVisible();
  await expect(page.getByText('A 95% reduction in elapsed processing time.')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/#\/portfolio$/);
  await expect(page.getByRole('link', { name: 'Original website' })).toHaveAttribute('href', '../dist/index.html');
  expect(errors).toEqual([]);
});

test('all routes and hash deep links', async ({ page }) => {
  const headings = [
    ['career', 'Building systems people can use.'],
    ['workshop', 'Making things work again.'],
    ['workshop/suzy-q', 'Suzy Q'],
    ['field-notes', 'Curiosity beyond work.'],
    ['field-notes/sailing', 'Learning to sail'],
    ['about', 'A little about me.'],
  ];
  for (const [path, name] of headings) {
    await page.goto('/#/' + path);
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
    if (path === 'career') await expect(page.getByRole('heading', { name: 'MAD Engine Global', exact: true })).toBeVisible();
  }
  await page.goto('/#/not-a-page');
  await expect(page.getByRole('heading', { name: "That page isn't here." })).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page.getByRole('heading', { level: 1, name: /Understanding complex systems/ })).toBeVisible();
});

test('pitch filter, plotted pitch selection, live metrics and data table', async ({ page }) => {
  await page.goto('/#/lab');
  await expect(page.locator('.pitch-point')).toHaveCount(16);
  await page.getByRole('button', { name: 'Slider', exact: true }).click();
  await expect(page.locator('.pitch-point')).toHaveCount(5);
  await expect(page.locator('.metrics')).toContainText('5');
  await page.getByRole('button', { name: 'Pitch 6, Slider, 83.5 mph, Ball' }).click();
  await expect(page.locator('.pitch-summary')).toContainText('Selected pitch 06');
  await expect(page.locator('.pitch-summary')).toContainText('83.5');
  await page.getByText('View the sample pitch records').click();
  await expect(page.locator('tbody tr')).toHaveCount(5);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(page.locator('.pitch-point')).toHaveCount(16);
});

test('mobile menu, responsive design and no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'MLB Lab' }).click();
  await expect(page.getByRole('heading', { name: 'Baseball as a data problem.' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole('button', { name: 'Changeup', exact: true }).click();
  await expect(page.locator('.pitch-point')).toHaveCount(4);
  await page.goto('/#/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('career timeline and expandable accomplishments', async ({ page }) => {
  await page.goto('/#/career');
  const jobs = page.locator('.timeline-item');
  await expect(jobs).toHaveCount(8);
  await expect(jobs.nth(0)).toContainText('Sr. Power BI Developer');
  await expect(jobs.nth(0)).toContainText('January 2023 – Present');
  await expect(jobs.nth(1)).toContainText('Redwood Credit Union');
  await expect(jobs.nth(1)).toContainText('January – December 2022');
  await expect(jobs.nth(2)).toContainText('Varis LLC');
  await expect(jobs.nth(2)).toContainText('approximately 300 reports');
  await expect(jobs.nth(3)).toContainText('DCI Donor Services');
  await expect(jobs.nth(1).getByText(/Levenshtein distance/)).not.toBeVisible();
  await jobs.nth(1).getByText('Selected accomplishments').click();
  await expect(jobs.nth(1).getByText(/Levenshtein distance/)).toBeVisible();
  await jobs.nth(2).getByText('Selected accomplishments').click();
  await expect(jobs.nth(2).getByText(/subscriptions, folder structures, and security settings/)).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await jobs.nth(4).getByText('Selected accomplishments').click();
  await jobs.nth(4).getByRole('link', { name: /A faster reporting process/ }).click();
  await expect(page.getByRole('heading', { name: 'A faster reporting process' })).toBeVisible();
});
