import { profile } from '../content';
import { H2, WRAP } from './Layout';

export function Contact() {
  return (
    <section id="contact" className="mt-20 bg-blue py-16 text-white [&_:focus-visible]:outline-white">
      <div className={WRAP}>
        <h2 className={H2}>Get in touch</h2>
        <p className="mt-4 max-w-2xl text-lg">I'm looking for a project, delivery or QA management role. I'm based in {profile.location}.</p>
        <p className="mt-6"><a href={`mailto:${profile.email}`} className="text-[clamp(1.125rem,3vw,1.75rem)] font-bold underline">{profile.email}</a></p>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
          <a href={profile.linkedin} className="underline">LinkedIn profile</a>
          <a href={profile.resume} className="underline">Download my resume (PDF)</a>
        </p>
      </div>
    </section>
  );
}
