import type { ReactNode } from 'react';
import { profile } from '../content';

export const WRAP = 'mx-auto w-full max-w-7xl px-5 md:px-12';
export const H2 = 'text-3xl font-bold md:text-[2.625rem] md:leading-tight';

const sections = [
  ['Experience', '/#experience'],
  ['Testing', '/#testing'],
  ['Apps', '/#apps'],
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to content</a>
      <header className={`${WRAP} flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 py-6 font-semibold`}>
        <a href="/" className="hover:underline">{profile.name}</a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 md:gap-x-8">
          {sections.map(([label, href]) => (
            <a key={href} href={href} className="py-1 hover:underline">{label}</a>
          ))}
          <a href={profile.resume} className="py-1 text-rust hover:underline">Resume</a>
          <a href="/#contact" className="py-1 text-rust hover:underline">Contact</a>
        </nav>
      </header>
      <main id="main">{children}</main>
    </>
  );
}
