import { expect, test } from '@playwright/test';
import { siteAddress } from '../scripts/site-address.mjs';

test('uses the address Vercel gives, unless a custom one is set', () => {
  expect(siteAddress({ VERCEL: '1', VERCEL_PROJECT_PRODUCTION_URL: 'example.vercel.app' })).toBe('https://example.vercel.app');
  expect(siteAddress({ SITE_URL: 'https://example.com/', VERCEL: '1', VERCEL_PROJECT_PRODUCTION_URL: 'x.vercel.app' })).toBe('https://example.com');
  expect(siteAddress({ SITE_URL: '' })).toBe('http://localhost:4173');
});

test('stops a Vercel build that would break shared links', () => {
  expect(() => siteAddress({ VERCEL: '1' })).toThrow(/SITE_URL/);
});
