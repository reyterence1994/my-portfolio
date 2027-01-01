import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { stories } from '../src/content';
import { ALL_STORIES_SITE } from '../playwright.config';

const storyFiles = (folder: string) => (existsSync(join(folder, 'stories')) ? readdirSync(join(folder, 'stories')).sort() : []);
const headings = ['The problem', 'What I decided', 'How it was tested', 'The result', 'What I would improve'];

test('the public site holds only stories whose owners agreed', async ({ page }) => {
  expect(storyFiles('dist')).toEqual(stories.filter((s) => s.published).map((s) => `${s.slug}.html`).sort());
  const publicHtml = ['index.html', '404.html', ...storyFiles('dist').map((f) => join('stories', f))]
    .map((f) => readFileSync(join('dist', f), 'utf8')).join();
  for (const hidden of stories.filter((s) => !s.published)) {
    expect(publicHtml).not.toContain(hidden.name);
    expect((await page.goto(`/stories/${hidden.slug}`))!.status()).toBe(404);
    await expect(page.getByRole('link', { name: 'Go to the main page' })).toBeVisible();
  }
});

test('the full build has every story, each in the same shape', async ({ page }) => {
  expect(storyFiles('dist-all')).toEqual(stories.map((s) => `${s.slug}.html`).sort());
  for (const story of stories) {
    await page.goto(`${ALL_STORIES_SITE}/stories/${story.slug}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(story.name);
    await expect(page.locator('article').getByRole('heading', { level: 2 })).toHaveText(story.sections.length ? headings : []);
    const live = page.getByRole('link', { name: 'Open the live app' });
    if (story.liveUrl) await expect(live).toHaveAttribute('href', story.liveUrl);
    else await expect(live).toHaveCount(0);
  }
});

test('the main page leads to the first story', async ({ page }) => {
  await page.goto(ALL_STORIES_SITE);
  await page.locator('#apps').getByRole('link', { name: `Read the ${stories[0].name} story` }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(stories[0].name);
});

test('each story leads to the next, and a lone story does not link to itself', async ({ page }) => {
  for (const [i, story] of stories.entries()) {
    await page.goto(`${ALL_STORIES_SITE}/stories/${story.slug}`);
    const next = page.getByRole('link', { name: /Next story/ });
    if (stories.length === 1) await expect(next).toHaveCount(0);
    else await expect(next).toHaveText(`Next story: ${stories[(i + 1) % stories.length].name}`);
  }
});

test('KRT Trucking shows only captioned sample screens', async ({ page }) => {
  await page.goto('/stories/krt-trucking');
  await expect(page.getByText('The bookings and people shown are made up.')).toBeVisible();
  await expect(page.locator('figcaption')).toHaveCount(3);
  await expect(page.locator('a[href*="krt-trucking-booking"]')).toHaveCount(0);
});

test('the main page lists the apps in order', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#apps').getByRole('link', { name: /^(Read|See)/ })).toHaveText([
    'Read the JT Homestay story', 'Read the Timeoff story', 'See the KRT Trucking screens',
  ]);
});

for (const story of stories) {
  test(`${story.name} has real screenshots and the right amount of text`, async ({ page }) => {
    const words = story.sections.flatMap((s) => s.paragraphs).join(' ').split(/\s+/).length;
    if (story.sections.length) {
      expect(words).toBeGreaterThanOrEqual(300);
      expect(words).toBeLessThanOrEqual(450);
    }
    for (const section of story.sections) expect(section.paragraphs.length, section.heading).toBeGreaterThan(0);
    expect(story.shots.length).toBeGreaterThanOrEqual(2);
    expect(story.shots.length).toBeLessThanOrEqual(4);
    await page.goto(ALL_STORIES_SITE);
    for (const shot of story.shots) {
      expect(shot.src).toMatch(new RegExp(`^/shots/${story.slug}/`));
      expect(shot.alt.length).toBeGreaterThan(20);
      const size = await page.evaluate(async (src) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        return { width: image.naturalWidth, height: image.naturalHeight };
      }, shot.src);
      expect(size).toEqual({ width: shot.width, height: shot.height });
    }
  });
}

test('the public site does not carry screenshots of hidden stories', () => {
  const folders = existsSync('dist/shots') ? readdirSync('dist/shots').sort() : [];
  expect(folders).toEqual(stories.filter((s) => s.published).map((s) => s.slug).sort());
});
