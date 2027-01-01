import type { Job } from './content';

/** Both ends are YYYY-MM. */
export interface Scale {
  start: string;
  end: string;
}

const toMonths = (date: string) => {
  const [year, month] = date.split('-').map(Number);
  return year * 12 + month - 1;
};

/** Where a job sits on the timeline, in percent of its width. */
export function barPosition(job: Pick<Job, 'start' | 'end'>, scale: Scale): { left: number; width: number } {
  const from = toMonths(scale.start);
  const total = toMonths(scale.end) - from;
  const start = toMonths(job.start);
  const end = toMonths(job.end ?? scale.end);
  return { left: ((start - from) / total) * 100, width: ((end - start) / total) * 100 };
}

export function formatMonth(date: string): string {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
