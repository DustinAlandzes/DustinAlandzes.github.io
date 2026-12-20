import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
    test('shows the intro, sections and contact links, and no form', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Software Engineer');
        await expect(page.getByText('I build and run web services.')).toBeVisible();
        for (const name of ['Work', 'Contact']) {
            await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
        }
        await expect(page.getByRole('heading', { level: 2, name: /Certifications|Projects/ })).toHaveCount(0);
        await expect(page.locator('main').getByRole('link', { name: 'dustin@alandzes.com' })).toHaveAttribute('href', 'mailto:dustin@alandzes.com');
        await expect(page.locator('form')).toHaveCount(0);
        await expect(page.locator('footer')).not.toContainText('©');
        await expect(page.locator('footer').getByRole('link')).toHaveCount(3);
        await expect(page.locator('footer').getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:dustin@alandzes.com');
        for (const name of ['Email', 'LinkedIn', 'GitHub']) {
            const box = await page.locator('footer').getByRole('link', { name }).boundingBox();
            expect(box?.width).toBeGreaterThanOrEqual(24);
            expect(box?.height).toBeGreaterThanOrEqual(24);
        }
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
        // A click before React hydrates does nothing, so click again until it takes effect.
        await expect(async () => {
            await page.getByRole('button', { name: /theme/i }).click();
            await expect(html).toHaveAttribute('data-theme', 'dark', { timeout: 1000 });
        }).toPass();
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(html).toHaveAttribute('data-theme', 'dark');
    });

    test('toggle reports its state with aria-pressed', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const toggle = page.getByRole('button', { name: /theme/i });
        await expect(toggle).toHaveAttribute('aria-pressed', 'false');
        await expect(async () => {
            await toggle.click();
            await expect(toggle).toHaveAttribute('aria-pressed', 'true', { timeout: 1000 });
        }).toPass();
    });

    test('toggle is hidden and page still renders without JavaScript', async ({ browser }) => {
        const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
        const page = await context.newPage();
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.locator('.theme-toggle')).toBeHidden();
        await context.close();
    });

    test('still sets the theme and shows the toggle when storage is blocked', async ({ page }) => {
        await page.addInitScript(() => {
            Storage.prototype.getItem = () => { throw new Error('blocked'); };
        });
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        await expect(page.getByRole('button', { name: /theme/i })).toBeVisible();
    });

    test('defaults to the system dark scheme', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });
});
