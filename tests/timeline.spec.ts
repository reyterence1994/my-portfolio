import { expect, test } from '@playwright/test';
import { barPosition, formatMonth } from '../src/timeline';

const scale = { start: '2015-01', end: '2027-01' };

test('a finished job spans its own dates', () => {
  const bar = barPosition({ start: '2015-12', end: '2022-07' }, scale);
  expect(bar.left).toBeCloseTo(7.64, 1);
  expect(bar.width).toBeCloseTo(54.86, 1);
});

test('a current job runs to the end of the timeline', () => {
  const bar = barPosition({ start: '2026-05', end: null }, scale);
  expect(bar.left + bar.width).toBeCloseTo(100, 5);
});

test('months are written out', () => {
  expect(formatMonth('2015-12')).toBe('December 2015');
});
