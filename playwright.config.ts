import { defineConfig } from '@playwright/test';

// Tests run against the two finished builds: the public site and the one showing every story.
export const PUBLIC_SITE = 'http://localhost:4173';
export const ALL_STORIES_SITE = 'http://localhost:4174';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL: PUBLIC_SITE, actionTimeout: 5000 },
  webServer: [
    { command: 'node tests/server.mjs dist 4173', url: PUBLIC_SITE },
    { command: 'node tests/server.mjs dist-all 4174', url: ALL_STORIES_SITE },
  ],
});
