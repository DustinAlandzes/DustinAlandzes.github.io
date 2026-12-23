import { expect, test } from '@playwright/test';

async function firstPost(page: import('@playwright/test').Page): Promise<string> {
    await page.goto('/blog', { waitUntil: 'domcontentloaded' });
    const link = page.locator('a.row-title').first();
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    expect(href).toMatch(/^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*$/);
    return href!;
}

test.describe('Blog', () => {
    test('index lists a post and the nav marks Blog as current', async ({ page }) => {
        await page.goto('/blog', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
        await expect(page.locator('a.row-title').first()).toBeVisible();
        const nav = page.getByRole('navigation', { name: 'Primary' });
        await expect(nav.locator('[aria-current="page"]')).toBeVisible();
        await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', '/blog');
    });

    test('the home page marks Home as current and links to the blog', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const nav = page.getByRole('navigation', { name: 'Primary' });
        await expect(nav.locator('[aria-current="page"]')).toHaveAttribute('href', '/');
        await expect(nav.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog');
    });

    test('a post renders prose within the readable measure and provides valid navigation', async ({ page }) => {
        const slug = await firstPost(page);
        await page.goto(slug, { waitUntil: 'domcontentloaded' });

        await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
        await expect(page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]')).toHaveAttribute('href', '/blog');

        const prose = page.locator('.prose');
        await expect(prose).toBeVisible();
        const { fontSize, width, ch } = await prose.evaluate((el) => {
            const probe = document.createElement('span');
            probe.style.cssText = 'position:absolute;visibility:hidden;width:65ch';
            el.appendChild(probe);
            const ch = probe.getBoundingClientRect().width;
            probe.remove();
            return { fontSize: getComputedStyle(el).fontSize, width: el.getBoundingClientRect().width, ch };
        });
        expect(fontSize).toBe('18px');
        expect(width).toBeLessThanOrEqual(ch + 1);

        const links = await page.locator('details.toc a').evaluateAll(as =>
            as.map(a => [a.getAttribute('href'), a.textContent?.trim()]));
        for (const [href, text] of links) {
            expect(href).toBeTruthy();
            expect(text).toBeTruthy();
            await expect(page.locator(`.prose h2${href}`)).toHaveText(text ?? '');
        }
    });

    test('shows the robot image wider than the text without an enlargement control', async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.goto('/blog/lego-robot-arm', { waitUntil: 'domcontentloaded' });
        const image = page.getByRole('img', { name: 'What the model sees and what it outputs' });
        await image.scrollIntoViewIfNeeded();
        const before = (await image.boundingBox())!;
        const prose = (await page.locator('.prose').boundingBox())!;
        const heading = (await page.getByRole('heading', { name: 'Pybricks' }).boundingBox())!;
        expect(before.width).toBeGreaterThan(prose.width * 1.5);
        expect(Math.abs((before.x + before.width / 2) - (prose.x + prose.width / 2))).toBeLessThan(1);
        expect(heading.y).toBeGreaterThanOrEqual(before.y + before.height);
        await image.click();
        expect((await image.boundingBox())!.width).toBe(before.width);
        await expect(page.getByRole('button', { name: /enlarge|reduce image/i })).toHaveCount(0);
        await expect(page.getByRole('dialog')).toHaveCount(0);
    });

    test('fits the wide image on a mobile screen', async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 700 });
        await page.goto('/blog/lego-robot-arm', { waitUntil: 'domcontentloaded' });
        const image = (await page.getByRole('img', { name: 'What the model sees and what it outputs' }).boundingBox())!;
        expect(image.x).toBeGreaterThanOrEqual(0);
        expect(image.x + image.width).toBeLessThanOrEqual(320);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });

    test('code blocks and theme-aware code colors render when a post includes code', async ({ page }) => {
        const slug = await firstPost(page);
        await page.goto(slug, { waitUntil: 'domcontentloaded' });
        const code = page.locator('.prose pre').first();
        if (await code.count() === 0) {
            test.skip();
        }

        await expect(code).toHaveAttribute('aria-label', /.+/);
        const firstSpan = code.locator('span').first();
        await expect(firstSpan).toBeVisible();

        await page.emulateMedia({ colorScheme: 'light' });
        await page.reload({ waitUntil: 'domcontentloaded' });
        const light = await code.locator('span').first().evaluate(el => getComputedStyle(el).color);
        await page.getByRole('button', { name: /theme/i }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        const dark = await code.locator('span').first().evaluate(el => getComputedStyle(el).color);
        expect(light).not.toBe(dark);
    });

    test('interactive MDX components work when present', async ({ page }) => {
        const slug = await firstPost(page);
        await page.goto(slug, { waitUntil: 'domcontentloaded' });
        const demo = page.locator('.demo');
        if (await demo.count() === 0) {
            test.skip();
        }

        const output = demo.locator('output');
        const initial = await output.textContent();
        const button = demo.getByRole('button').first();
        await button.click();
        await expect(output).not.toHaveText(initial ?? '');
    });

    test('the 404 page has the skip-link target', async ({ page }) => {
        const res = await page.goto('/blog/nope', { waitUntil: 'domcontentloaded' });
        expect(res?.status()).toBe(404);
        await expect(page.locator('a.skip')).toHaveAttribute('href', '#main');
        await expect(page.locator('main#main')).toHaveCount(1);
        await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
    });

    test('a post has no horizontal overflow on mobile', async ({ page }) => {
        const slug = await firstPost(page);
        await page.goto(slug, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() =>
            document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
    });

    test('there is no feed, no tag pages, and no tag, feed or social markup', async ({ page, request }) => {
        const slug = await firstPost(page);
        for (const url of ['/', '/blog', slug]) {
            await page.goto(url, { waitUntil: 'domcontentloaded' });
            await expect(page.locator('a[href*="rss"], a[href*="/tags/"], .tag, .tags')).toHaveCount(0);
            await expect(page.locator('meta[property^="og:"], meta[name^="twitter:"], link[rel="alternate"], link[rel="canonical"], meta[name="keywords"]')).toHaveCount(0);
        }
        expect((await request.get('/rss.xml')).status()).toBe(404);
        expect((await request.get('/blog/tags/design')).status()).toBe(404);
    });

    test('sitemap.xml and robots.txt list the blog', async ({ request }) => {
        const sitemap = await request.get('/sitemap.xml');
        expect(sitemap.ok()).toBe(true);
        const xml = await sitemap.text();
        expect(xml).toContain('/blog</loc>');
        expect(xml).toMatch(/\/blog\/[a-z0-9-]+<\/loc>/);
        expect(xml).not.toContain('/tags/');
        const robots = await request.get('/robots.txt');
        expect(robots.ok()).toBe(true);
        expect(await robots.text()).toMatch(/Sitemap: .+\/sitemap\.xml/);
    });
});
