import type { ReactElement } from 'react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export interface PageMeta {
  title: string;
  description: string;
}

export interface RouteDef {
  path: string;
  element: ReactElement;
  meta: PageMeta;
}

/** Pages built so far. Each is prerendered to static HTML. */
export const routes: RouteDef[] = [
  {
    path: '/',
    element: <Home />,
    meta: {
      title: 'Sri Chaitanya Schools Rajasthan',
      description:
        'CBSE schooling from Nursery upwards, with teachers who notice your child, lessons they take part in, and a branch close to home.',
    },
  },
];

export const notFound: RouteDef = {
  path: '*',
  element: <NotFound />,
  meta: { title: 'Page not found | Sri Chaitanya Schools Rajasthan', description: 'This page does not exist.' },
};
