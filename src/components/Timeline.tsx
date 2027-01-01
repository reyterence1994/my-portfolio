import { type Color, jobs } from '../content';
import { barPosition } from '../timeline';

const START_YEAR = 2015;
/** Bars narrower than this (in percent) carry their label on the left instead of inside. */
const ROOM_FOR_LABEL = 20;
const fill: Record<Color, string> = { blue: 'bg-blue', rust: 'bg-rust', green: 'bg-green' };
const edge: Record<Color, string> = { blue: 'border-blue', rust: 'border-rust', green: 'border-green' };

const years = (start: string, end: string | null) => `${start.slice(0, 4)} to ${end ? end.slice(0, 4) : 'now'}`;

export function Timeline({ now }: { now: string }) {
  const scale = { start: `${START_YEAR}-01`, end: now };
  const ticks = Array.from({ length: Number(now.slice(0, 4)) - START_YEAR + 1 }, (_, i) => START_YEAR + i)
    .map((year) => ({ year, left: barPosition({ start: `${START_YEAR}-01`, end: `${year}-01` }, scale).width }))
    .filter((tick) => tick.left < 95);
  const oldestFirst = [...jobs].reverse();

  return (
    <nav aria-label="Career timeline" className="relative mt-12 md:border-t-2 md:border-ink md:pt-12 md:pb-10">
      <div aria-hidden="true" className="absolute inset-0 hidden md:block">
        {ticks.map(({ year, left }, i) => (
          <span key={year} style={{ left: `${left}%` }} className="absolute inset-y-0 border-l border-line pt-2 pl-1.5 text-sm text-soft">
            {i % 2 === 0 && year}
          </span>
        ))}
      </div>

      <ul className="flex flex-col-reverse gap-5 md:hidden">
        {oldestFirst.map((job) => (
          <li key={job.id}>
            <a href={`#${job.id}`} className={`block border-l-8 py-1 pl-4 ${edge[job.color]}`}>
              <span className="text-soft">{years(job.start, job.end)}</span>
              <b className="block text-xl">{job.barTitle}</b>
              {job.barText}
            </a>
          </li>
        ))}
      </ul>

      <ul className="relative hidden flex-col gap-5 md:flex">
        {oldestFirst.map((job) => {
          const { left, width } = barPosition(job, scale);
          const inside = width >= ROOM_FOR_LABEL;
          const label = (
            <>
              <b className="block text-lg">{job.barTitle}</b>
              {job.barText}
              <span className="sr-only">, {years(job.start, job.end)}</span>
            </>
          );
          return (
            <li key={job.id}>
              <a href={`#${job.id}`} className="group flex items-stretch leading-snug">
                <span style={{ width: `${left}%` }} className="shrink-0 pr-4 text-right">
                  {!inside && <span className="inline-block bg-white py-3 pl-3">{label}</span>}
                </span>
                <span style={{ width: `${width}%` }} className={`bar min-h-18 shrink-0 rounded-sm text-white group-hover:brightness-90 ${fill[job.color]} ${inside ? 'px-4 py-3' : ''}`}>
                  {inside && label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
