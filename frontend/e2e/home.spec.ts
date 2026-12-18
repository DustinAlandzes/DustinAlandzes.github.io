import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
    test('shows the intro, sections and contact links, and no form', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1 })).toContainText('Software Applications Engineer');
        for (const name of ['Work', 'Certifications', 'Projects', 'Contact']) {
            await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
        }
        await expect(page.getByText('CKA: Certified Kubernetes Administrator')).toBeVisible();
        await expect(page.getByText(/Terraform Associate/)).toHaveCount(0);
        await expect(page.locator('main').getByRole('link', { name: 'dustin@alandzes.com' })).toHaveAttribute('href', 'mailto:dustin@alandzes.com');
        await expect(page.locator('form')).toHaveCount(0);
    });

    test('has no horizontal overflow on mobile', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
    });

    test('theme toggle flips light and dark and survives a reload', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const html = page.locator('html');
        await expect(html).toHaveAttribute('data-theme', 'light');
        await page.getByRole('button', { name: /theme/i }).click();
        await expect(html).toHaveAttribute('data-theme', 'dark');
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(html).toHaveAttribute('data-theme', 'dark');
    });

    test('defaults to the system dark scheme', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });
});
