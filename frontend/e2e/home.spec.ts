import { expect, test } from '@playwright/test';

test.describe('Home page', () => {
    test('shows work and recent posts, with contact links in the footer', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        await expect(page.locator('header .brand + .globe')).toBeVisible();
        await expect(page.locator('main .globe')).toHaveCount(0);
        await expect(page.locator('main section')).toHaveCount(3);
        await expect(page.locator('main section h2')).toHaveCount(3);
        const primaryLinks = page.getByRole('navigation', { name: 'Primary' }).getByRole('link');
        expect(await primaryLinks.count()).toBeGreaterThanOrEqual(2);
        await expect(page.getByRole('heading', { level: 2, name: 'Contact' })).toHaveCount(0);
        await expect(page.getByRole('heading', { level: 2, name: 'Projects' })).toHaveCount(0);
        await expect(page.locator('form')).toHaveCount(0);
        await expect(page.locator('footer')).not.toContainText('©');
        await expect(page.locator('footer').getByRole('link')).toHaveCount(2);
        await expect(page.locator('footer').getByRole('link', { name: 'Email' })).toHaveCount(0);
    });

    test('aligns the footer icon buttons with equal size and spacing', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const buttons = await page.locator('footer .icon-link').evaluateAll(links => links.map(link => {
            const r = link.getBoundingClientRect();
            const icon = link.querySelector('svg')!.getBoundingClientRect();
            return { left: r.left, top: r.top, width: r.width, height: r.height, iconX: icon.left + icon.width / 2, iconY: icon.top + icon.height / 2, border: getComputedStyle(link).borderTopWidth };
        }));
        expect(buttons).toHaveLength(2);
        for (const button of buttons) {
            expect(button.width).toBeGreaterThanOrEqual(40);
            expect(button.height).toBeGreaterThanOrEqual(40);
            expect(button.top).toBe(buttons[0].top);
            expect(button.width).toBe(buttons[0].width);
            expect(button.height).toBe(buttons[0].height);
            expect(button.border).toBe('0px');
            expect(Math.abs(button.iconX - (button.left + button.width / 2))).toBeLessThanOrEqual(1);
            expect(Math.abs(button.iconY - (button.top + button.height / 2))).toBeLessThanOrEqual(1);
        }
    });

    test('shows larger, evenly spaced certification badges across screen sizes', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        for (const viewport of [{ width: 1280, height: 800 }, { width: 320, height: 700 }]) {
            await page.setViewportSize(viewport);
            const badges = await page.locator('#certifications a').evaluateAll(links => links.map(link => {
                const rect = link.getBoundingClientRect();
                return { left: rect.left, top: rect.top, width: rect.width, height: rect.height, fit: getComputedStyle(link.querySelector('img')!).objectFit };
            }));
            expect(badges).toHaveLength(3);
            for (const badge of badges) {
                expect(badge.width).toBeGreaterThan(120);
                expect(Math.abs(badge.width - badges[0].width)).toBeLessThan(1);
                expect(Math.abs(badge.height - badges[0].height)).toBeLessThan(1);
                expect(badge.fit).toBe('contain');
            }
            expect(Math.abs(badges[1].top - badges[0].top)).toBeLessThan(1);
            if (viewport.width === 1280) {
                expect(Math.abs(badges[2].top - badges[0].top)).toBeLessThan(1);
                expect(Math.abs((badges[1].left - badges[0].left) - (badges[2].left - badges[1].left))).toBeLessThan(1);
            } else {
                expect(badges[2].top).toBeGreaterThan(badges[0].top);
                expect(Math.abs(badges[2].left - badges[0].left)).toBeLessThan(1);
            }
            expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
        }
        const kubernetesBadge = page.getByRole('img', { name: 'CKA: Certified Kubernetes Administrator' });
        await kubernetesBadge.scrollIntoViewIfNeeded();
        await expect.poll(() => kubernetesBadge.evaluate(img => {
            const image = img as HTMLImageElement;
            return image.naturalWidth / image.naturalHeight;
        })).toBe(1);
    });

    test('has no horizontal overflow on mobile', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
    });

    test('uses fallback fonts when generated font variables are unavailable', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const fonts = await page.evaluate(() => {
            document.documentElement.className = '';
            const meta = document.querySelector('.meta');
            if (!meta) throw new Error('Expected a metadata element');
            return { body: getComputedStyle(document.body).fontFamily, mono: getComputedStyle(meta).fontFamily };
        });
        expect(fonts.body).toContain('Georgia');
        expect(fonts.mono).toContain('monospace');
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
        await expect(page.getByRole('heading', { level: 2, name: 'Work' })).toBeVisible();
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
