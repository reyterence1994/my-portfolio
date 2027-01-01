import { certifications, education } from '../content';
import { H2, WRAP } from './Layout';

export function Credentials() {
  return (
    <section id="certifications" className={`${WRAP} pt-20`}>
      <h2 className={H2}>Education and certifications</h2>
      <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <h3 className="text-xl font-bold">{education.degree}</h3>
          <p>{education.school}</p>
          <p className="text-soft">{education.years}</p>
        </div>
        <ul>
          {certifications.map(({ name, detail }) => (
            <li key={name} className="border-t border-line py-3 first:border-t-0 first:pt-0">
              <span className="font-semibold">{name}</span>
              <span className="block text-soft">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
