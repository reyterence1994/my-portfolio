import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { profile, visibleStories } from './content';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { StoryPage } from './pages/Story';

export { stories, visibleStories } from './content';

export interface Page {
  path: string;
  title: string;
  description: string;
  html: string;
}

export function renderPages({ showAll, now }: { showAll: boolean; now: string }): Page[] {
  const stories = visibleStories(showAll);
  const page = (path: string, title: string, description: string, element: ReactElement): Page => ({
    path, title, description, html: renderToStaticMarkup(element),
  });
  return [
    page('/', `${profile.name}, QA and delivery lead`, profile.intro, <Home now={now} stories={stories} />),
    ...stories.map((story, i) => {
      const next = stories.length > 1 ? stories[(i + 1) % stories.length] : undefined;
      return page(`/stories/${story.slug}`, `${story.name}, a project by ${profile.name}`, `${story.summary}.`, <StoryPage story={story} next={next} />);
    }),
    page('/404', `Page not found, ${profile.name}`, 'This page does not exist.', <NotFound />),
  ];
}
