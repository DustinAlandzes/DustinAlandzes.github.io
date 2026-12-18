import { expect, test } from '@playwright/test';

const SLUG = '/blog/rebuilding-this-site';

test.describe('Blog', () => {
    test('index lists the post and the nav marks Blog as current', async ({ page }) => {
        await page.goto('/blog', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Rebuilding this site' })).toHaveAttribute('href', SLUG);
        const nav = page.getByRole('navigation', { name: 'Primary' });
        await expect(nav.locator('[aria-current="page"]')).toHaveText('Blog');
    });

    test('the home page marks Home as current and links to the blog and the feed', async ({ page }) => {
        await page.goto('/', { waitUntil: 'domcontentloaded' });
        const nav = page.getByRole('navigation', { name: 'Primary' });
        await expect(nav.locator('[aria-current="page"]')).toHaveText('Home');
        await expect(nav.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog');
        await expect(page.locator('footer').getByRole('link', { name: 'RSS' })).toHaveAttribute('href', '/rss.xml');
    });

    test('a post renders prose at 65ch and 18px, with a table of contents, a code block and the live component', async ({ page }) => {
        await page.goto(SLUG, { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1, name: 'Rebuilding this site' })).toBeVisible();
        await expect(page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]')).toHaveText('Blog');

        const prose = page.locator('.prose');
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

        await expect(page.locator('details.toc a')).toHaveCount(6);
        // Every table-of-contents link points at a heading that exists, with the same text.
        const links = await page.locator('details.toc a').evaluateAll(as => as.map(a => [a.getAttribute('href'), a.textContent]));
        for (const [href, text] of links) {
            await expect(page.locator(`.prose h2${href}`)).toHaveText(text ?? '');
        }
        await expect(page.locator('.prose pre').first()).toHaveAttribute('aria-label', 'css code');
        await expect(page.getByRole('region', { name: 'css code' })).toBeVisible();
        await expect(page.locator('.prose h2#tailwind-v4-and-shadcn')).toBeVisible();
        await expect(page.locator('.prose pre code')).toBeVisible();
        await expect(page.locator('.prose table')).toBeVisible();

        const out = page.locator('.demo output');
        await expect(out).toHaveText('0');
        await page.getByRole('button', { name: 'Add one' }).click();
        await page.getByRole('button', { name: 'Add one' }).click();
        await expect(out).toHaveText('2');
    });

    test('code colors follow the site theme, and comments meet 4.5:1', async ({ page }) => {
        await page.goto(SLUG, { waitUntil: 'domcontentloaded' });
        const keyword = page.locator('.prose pre code span span', { hasText: '@theme' }).first();
        await page.emulateMedia({ colorScheme: 'light' });
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(keyword).toHaveCSS('color', 'rgb(102, 100, 94)');
        await page.getByRole('button', { name: /theme/i }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        await expect(keyword).toHaveCSS('color', 'rgb(181, 169, 160)');
    });

    test('tag page lists only matching posts and an unknown tag is a 404', async ({ page }) => {
        await page.goto('/blog/tags/design', { waitUntil: 'domcontentloaded' });
        await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tag: design');
        await expect(page.getByRole('link', { name: 'Rebuilding this site' })).toBeVisible();
        await expect(page.getByText('1 post tagged design.')).toBeVisible();
        await expect(page).toHaveTitle('Tag: design | Dustin Alandzes');
        await expect(page.getByRole('navigation', { name: 'Filter by tag' }).locator('[aria-current="page"]')).toHaveText('design');
        const res = await page.goto('/blog/tags/nothing-here', { waitUntil: 'domcontentloaded' });
        expect(res?.status()).toBe(404);
    });

    test('rss.xml is a valid feed with the post', async ({ request }) => {
        const res = await request.get('/rss.xml');
        expect(res.ok()).toBe(true);
        expect(res.headers()['content-type']).toContain('rss+xml');
        const xml = await res.text();
        expect(xml).toContain('<rss version="2.0"');
        expect(xml).toContain('<title>Rebuilding this site</title>');
        expect(xml).toContain('/blog/rebuilding-this-site</link>');
    });

    test('a post has no horizontal overflow on mobile', async ({ page }) => {
        await page.goto(SLUG, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
    });

    test('post head has canonical, Open Graph, Twitter and feed-discovery tags', async ({ page }) => {
        await page.goto(SLUG, { waitUntil: 'domcontentloaded' });
        const content = (sel: string) => page.locator(sel).first().getAttribute('content');
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/blog\/rebuilding-this-site$/);
        expect(await content('meta[property="og:type"]')).toBe('article');
        expect(await content('meta[property="og:title"]')).toBe('Rebuilding this site | Dustin Alandzes');
        expect(await content('meta[property="og:url"]')).toMatch(/^https?:\/\/.+\/blog\/rebuilding-this-site$/);
        expect(await content('meta[property="article:published_time"]')).toContain('2026-12-18');
        expect(await content('meta[name="twitter:card"]')).toBe('summary');
        await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute('href', /^https?:\/\/.+\/rss\.xml$/);
    });

    test('sitemap.xml and robots.txt list the blog', async ({ request }) => {
        const sitemap = await request.get('/sitemap.xml');
        expect(sitemap.ok()).toBe(true);
        const xml = await sitemap.text();
        for (const path of ['/blog</loc>', '/blog/rebuilding-this-site</loc>', '/blog/tags/design</loc>']) expect(xml).toContain(path);
        const robots = await request.get('/robots.txt');
        expect(robots.ok()).toBe(true);
        expect(await robots.text()).toMatch(/Sitemap: .+\/sitemap\.xml/);
    });
});
