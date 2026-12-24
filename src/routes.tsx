import type { ReactElement } from 'react';
import { branchArea, branches, branchPath } from './data';
import About from './pages/About';
import BranchPage from './pages/Branch';
import Academics from './pages/Academics';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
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
  {
    path: '/about',
    element: <About />,
    meta: {
      title: 'About Us | Sri Chaitanya Schools Rajasthan',
      description:
        'Sri Chaitanya began in 1986, and has grown from one founding idea into an education group with schools across India.',
    },
  },
  {
    path: '/academics',
    element: <Academics />,
    meta: {
      title: 'Academics | Sri Chaitanya Schools Rajasthan',
      description:
        'We follow the CBSE syllabus, and teach it through discussion, experiments, projects and plenty of practice.',
    },
  },
  {
    path: '/admissions',
    element: <Admissions />,
    meta: {
      title: 'Admissions | Sri Chaitanya Schools Rajasthan',
      description: 'Here’s what happens, what to bring, and which classes each branch offers.',
    },
  },
  {
    path: '/contact',
    element: <Contact />,
    meta: {
      title: 'Contact Us | Sri Chaitanya Schools Rajasthan',
      description: 'Call the Jaipur office, or go straight to the branch nearest you.',
    },
  },
  // One page per branch in the data. Unnamed branches 9 to 14 are not pages.
  ...branches.map((b) => ({
    path: branchPath(b),
    element: <BranchPage branch={b} />,
    meta: {
      title: `Sri Chaitanya School, ${b.displayName}`,
      description: `${branchArea(b)}. CBSE schooling, close to home: ${b.classes} at ${b.address}.`,
    },
  })),
];

export const notFound: RouteDef = {
  path: '*',
  element: <NotFound />,
  meta: { title: 'Page not found | Sri Chaitanya Schools Rajasthan', description: 'This page does not exist.' },
};
