import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { ALL_STORIES_SITE as SITE } from '../playwright.config';
import { stories } from '../src/content';

const paths = ['/', '/404', ...stories.map((s) => `/stories/${s.slug}`)];
const files = (folder: string) => readdirSync(folder, { recursive: true, encoding: 'utf8' });

for (const path of paths) {
  test(`${path} has no accessibility problems`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [360, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(SITE + path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    }
  });

  test(`${path} can be used with only a keyboard`, async ({ page }) => {
    await page.goto(SITE + path);
    const expected = await page.locator('a:visible').count();
    const reached = new Set<number>();
    for (let i = 0; i < expected + 1; i++) {
      await page.keyboard.press('Tab');
      const focus = await page.evaluate(() => {
        const el = document.activeElement!;
        return { index: [...document.querySelectorAll('a')].indexOf(el as HTMLAnchorElement), outline: getComputedStyle(el).outlineStyle };
      });
      if (focus.index < 0) continue;
      expect(focus.outline).not.toBe('none');
      reached.add(focus.index);
    }
    expect(reached.size).toBeGreaterThanOrEqual(expected);
  });

  test(`${path} has links that lead somewhere`, async ({ page, request }) => {
    await page.goto(SITE + path);
    const links = await page.locator('a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    for (const link of new Set(links.filter((href) => href.startsWith(SITE)))) {
      const url = new URL(link);
      const response = await request.get(url.origin + url.pathname);
      expect(response.status(), link).toBe(200);
      if (url.hash) expect(await response.text(), link).toContain(`id="${url.hash.slice(1)}"`);
    }
  });

  test(`${path} shows a title, text and picture when shared`, async ({ page, request }) => {
    await page.goto(SITE + path);
    const meta = (key: string) => page.locator(`meta[property="${key}"]`).getAttribute('content');
    expect(await meta('og:title')).toBe(await page.title());
    expect(await meta('og:description')).toBe(await page.locator('meta[name="description"]').getAttribute('content'));
    const image = new URL((await meta('og:image'))!);
    expect((await request.get(SITE + image.pathname)).headers()['content-type']).toBe('image/png');
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute('href'))!).pathname).toBe(path);
  });

  test(`${path} loads only its own files, without errors`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('request', (r) => !r.url().startsWith(SITE) && problems.push(r.url()));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    const response = await page.goto(SITE + path, { waitUntil: 'networkidle' });
    expect(problems).toEqual([]);
    expect(response!.headers()['content-security-policy']).toContain("default-src 'none'");
  });
}

// Names that must not appear are kept out of this repository: PRIVATE_WORDS="one,two" npm test
const privateWords = (process.env.PRIVATE_WORDS ?? '').toLowerCase().split(',').filter(Boolean);

test('no private detail is in either build', () => {
  for (const folder of ['dist', 'dist-all']) {
    for (const file of files(folder).filter((f) => /\.(html|css|js|svg|txt|json|xml)$/.test(f))) {
      const text = readFileSync(join(folder, file), 'utf8');
      for (const word of privateWords) expect(text.toLowerCase(), file).not.toContain(word);
      expect(text, file).not.toMatch(/e2e-playwright-tests|\+63/i);
    }
  }
});
