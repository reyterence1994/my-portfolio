import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { profile } from '../src/content';

test('the resume downloads and carries no phone number', async ({ request }) => {
  const response = await request.get(profile.resume);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toBe('application/pdf');
  const text = execFileSync('pdftotext', ['-layout', '-', '-'], { input: await response.body(), encoding: 'utf8' });
  expect(text).toContain('QA Specialist');
  expect(text).toContain('reyterence.a.egoc@gmail.com');
  expect(text).toContain('linkedin.com/in/reyterenceegoc');
  expect(text).not.toMatch(/\+63|\b907\b/);
  // Names kept out of this repository: PRIVATE_WORDS="one,two" npm test
  const flat = text.toLowerCase().replace(/\s+/g, ' ');
  for (const word of (process.env.PRIVATE_WORDS ?? '').toLowerCase().split(',').filter(Boolean)) expect(flat).not.toContain(word);
});
