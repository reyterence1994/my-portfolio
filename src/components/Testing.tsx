import { testing } from '../content';
import { H2, WRAP } from './Layout';

export function Testing() {
  return (
    <section id="testing" className="mt-12 bg-ink py-16 text-white md:py-20">
      <div className={`${WRAP} grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-12`}>
        <h2 className={H2}>How I test</h2>
        <dl className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
          {testing.map(({ title, text }) => (
            <div key={title}>
              <dt className="text-xl font-bold">{title}</dt>
              <dd className="mt-1 text-[#d5daea]">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
