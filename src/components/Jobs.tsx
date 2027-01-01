import { type Color, jobs } from '../content';
import { formatMonth } from '../timeline';
import { H2, WRAP } from './Layout';

const text: Record<Color, string> = { blue: 'text-blue', rust: 'text-rust', green: 'text-green' };

export function Jobs() {
  return (
    <section id="experience" className={`${WRAP} scroll-mt-4 pt-20`}>
      <h2 className={H2}>Experience</h2>
      {jobs.map((job) => (
        <article key={job.id} id={job.id} className="grid scroll-mt-4 gap-x-12 gap-y-4 border-t border-line py-8 first-of-type:mt-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div>
            <h3 className={`text-2xl font-bold ${text[job.color]}`}>{job.company === 'Freelance' ? job.role : job.company}</h3>
            <p className="font-medium">{job.company === 'Freelance' ? job.company : job.role}</p>
            <p className="text-soft">{formatMonth(job.start)} to {job.end ? formatMonth(job.end) : 'now'}</p>
          </div>
          <ul className="list-disc space-y-2 pl-5 marker:text-soft">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
    </section>
  );
}
