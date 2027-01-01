import { smallApps, type Story } from '../content';
import { H2, WRAP } from './Layout';

export function Apps({ stories }: { stories: Story[] }) {
  return (
    <section id="apps" className={`${WRAP} pt-16 md:pt-20`}>
      <h2 className={H2}>Apps I took from requirements to launch</h2>
      <p className="mt-4 max-w-2xl text-lg text-soft">
        I wrote the requirements, directed AI tools to build the code, tested the features and put the apps online.
      </p>
      <ul className={`mt-10 grid gap-x-7 gap-y-12 ${stories.length > 1 ? 'md:grid-cols-[1.55fr_1fr_1fr]' : ''}`}>
        {stories.map((story) => (
          <li key={story.slug} className={stories.length > 1 ? '' : 'grid items-center gap-x-12 gap-y-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]'}>
            {story.shots[0] && (
              <img src={story.shots[0].src} alt="" width={story.shots[0].width} height={story.shots[0].height} loading="lazy"
                className={`w-full rounded-sm border border-line object-cover object-left-top ${stories.length > 1 ? 'aspect-3/2 md:aspect-auto md:h-72' : ''}`} />
            )}
            <div className={stories.length > 1 ? 'mt-4' : ''}>
              <h3 className="text-2xl font-bold">{story.name}</h3>
              <p className="mt-1 text-soft">{story.summary}</p>
              <a href={`/stories/${story.slug}`} className="mt-2 inline-block font-semibold text-blue underline">
                {story.sections.length ? `Read the ${story.name} story` : `See the ${story.name} screens`}
              </a>
            </div>
          </li>
        ))}
      </ul>
      <h3 className="mt-14 text-xl font-bold">More apps</h3>
      <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
        {smallApps.map((app) => (
          <li key={app.name} className="border-t border-line py-4">
            {app.url ? <a href={app.url} className="text-lg font-semibold text-blue underline">{app.name}</a> : <b className="text-lg">{app.name}</b>}
            <p className="text-soft">{app.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
