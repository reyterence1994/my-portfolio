import { Apps } from '../components/Apps';
import { Contact } from '../components/Contact';
import { Credentials } from '../components/Credentials';
import { Jobs } from '../components/Jobs';
import { Layout, WRAP } from '../components/Layout';
import { Testing } from '../components/Testing';
import { Timeline } from '../components/Timeline';
import { profile, type Story } from '../content';

export function Home({ now, stories }: { now: string; stories: Story[] }) {
  return (
    <Layout>
      <section className={`${WRAP} pt-8 md:pt-14`}>
        <h1 className="max-w-5xl text-[min(clamp(2.5rem,6.2vw,5.25rem),13vw)] leading-none font-bold">{profile.headline}</h1>
        <p className="mt-6 max-w-2xl text-xl text-soft">{profile.intro}</p>
        <Timeline now={now} />
      </section>
      <Jobs />
      <Testing />
      <Apps stories={stories} />
      <Credentials />
      <Contact />
    </Layout>
  );
}
