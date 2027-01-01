import { expect, test } from '@playwright/test';

test('says whose site this is without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page).toHaveTitle('Rey Terence Egoc, QA and delivery lead');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('I lead QA and delivery, and I ship on schedule.');
  await context.close();
});

test('unknown address shows a helpful page', async ({ page }) => {
  await page.goto('/404');
  await expect(page.getByRole('link', { name: 'Go to the main page' })).toBeVisible();
});

test('sections appear in the planned order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText([
    'Experience', 'How I test', 'Apps I took from requirements to launch', 'Education and certifications', 'Get in touch',
  ]);
});

test('a timeline bar leads to its job', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Career timeline' }).getByRole('link', { name: /Accenture/ }).click();
  await expect(page).toHaveURL(/#accenture$/);
  await expect(page.getByRole('heading', { name: 'Accenture' })).toBeInViewport();
});

test('contact details are real links', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact');
  await expect(contact.getByRole('link', { name: 'reyterence.a.egoc@gmail.com' })).toHaveAttribute('href', 'mailto:reyterence.a.egoc@gmail.com');
  await expect(contact.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/reyterenceegoc');
  await expect(contact.getByRole('link', { name: /resume/i })).toHaveAttribute('href', '/Rey-Terence-Egoc-Resume.pdf');
});

for (const width of [320, 768, 1440]) {
  test(`nothing scrolls sideways at ${width} pixels wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test('the newest job comes first on a phone, last on a computer', async ({ page }) => {
  const bar = (name: RegExp) => page.getByRole('navigation', { name: 'Career timeline' }).getByRole('link', { name });
  const top = async (name: RegExp) => (await bar(name).boundingBox())!.y;
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  expect(await top(/QA Specialist/)).toBeLessThan(await top(/Accenture/));
  await page.setViewportSize({ width: 1440, height: 800 });
  expect(await top(/QA Specialist/)).toBeGreaterThan(await top(/Accenture/));
});

for (const width of [320, 768, 1440]) {
  test(`text at double size still fits at ${width} pixels wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    const cutOff = await page.locator('main *').evaluateAll((all) =>
      all.filter((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline' && !el.closest('[aria-hidden], .sr-only')).map((el) => el.textContent));
    expect(cutOff).toEqual([]);
  });
}

test('bars do not animate for people who prefer less motion', async ({ page }) => {
  const animations = () => page.evaluate(() => document.getAnimations().length);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await animations()).toBe(0);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  expect(await animations()).toBe(3);
});

test('an app that is only code is labelled as code', async ({ page }) => {
  await page.goto('/');
  const codeOnly = page.locator('#apps li', { has: page.locator('a[href*="github.com"]') });
  await expect(codeOnly).toHaveCount(1);
  await expect(codeOnly).toContainText('code on GitHub');
});
