import { Contact } from '../components/Contact';
import { Layout, WRAP } from '../components/Layout';
import type { Shot, Story } from '../content';

function Figure({ shot, first }: { shot: Shot; first?: boolean }) {
  return (
    <figure className="my-10">
      <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading={first ? 'eager' : 'lazy'}
        className="h-auto w-full rounded-sm border border-line" />
      {shot.caption && <figcaption className="mt-3 max-w-prose text-lg">{shot.caption}</figcaption>}
    </figure>
  );
}

/** The first screenshot opens the page. The others follow the second and later sections. */
export function StoryPage({ story, next }: { story: Story; next?: Story }) {
  const [cover, ...rest] = story.shots;
  return (
    <Layout>
      <article className={`${WRAP} pt-8 pb-4 md:pt-14`}>
        <p><a href="/#apps" className="font-semibold text-blue underline">All apps</a></p>
        <h1 className="mt-4 text-[min(clamp(2.5rem,6.2vw,5.25rem),13vw)] leading-none font-bold">{story.name}</h1>
        <p className="mt-5 max-w-2xl text-xl text-soft">{story.summary}</p>
        {story.intro && <p className="mt-5 max-w-prose text-lg">{story.intro}</p>}
        {story.liveUrl && <p className="mt-6"><a href={story.liveUrl} className="inline-block rounded-sm bg-rust px-5 py-3 font-bold text-white hover:brightness-90">Open the live app</a></p>}
        {cover && <Figure shot={cover} first />}
        {story.sections.length === 0 && rest.map((shot) => <Figure key={shot.src} shot={shot} />)}
        {story.sections.map((section, i) => (
          <div key={section.heading}>
            <section className="grid gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <h2 className="text-2xl font-bold">{section.heading}</h2>
              <div className="max-w-prose space-y-4 text-lg">
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
              </div>
            </section>
            {i > 0 && rest[i - 1] && <Figure shot={rest[i - 1]} />}
          </div>
        ))}
        {next && (
          <p className="border-t border-line pt-8 text-2xl font-bold">
            <a href={`/stories/${next.slug}`} className="text-blue underline">Next story: {next.name}</a>
          </p>
        )}
      </article>
      <Contact />
    </Layout>
  );
}
