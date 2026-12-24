/**
 * Campus facilities shown on branch pages, with the design's icons. Until a
 * branch's facilities are confirmed (branch.facilitiesConfirmed), production
 * hides the section.
 */
import type { ReactNode } from 'react';

const icon = (children: ReactNode) => (
  <svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export interface Facility {
  key: string;
  title: string;
  text: string | null;
  icon: ReactNode;
}

export const facilities: Facility[] = [
  { key: 'smart', title: 'Smart classrooms', text: 'Smartboards, discussions and presentations.', icon: icon(<path d="M3 4h18v12H3zM12 16v4M8 20h8M7 12l3-3 2 2 4-4" />) },
  { key: 'lab', title: 'Science lab', text: 'Hands-on experiments and projects.', icon: icon(<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9" />) },
  { key: 'playground', title: 'Playground', text: 'Games, sports and sports meets.', icon: icon(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5l4 3-1.5 4.7h-5L8 10.5zM12 3v4.5M20.5 9.5L16 10.5M17.5 19l-3-3.8M6.5 19l3-3.8M3.5 9.5L8 10.5" /></>) },
  { key: 'arts', title: 'Music, dance and art', text: 'A stage for every kind of talent.', icon: icon(<><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>) },
  { key: 'yoga', title: 'Yoga', text: 'Time to breathe, stretch and focus.', icon: icon(<><circle cx="12" cy="5" r="2.3" /><path d="M12 8v6M5 12l7-3 7 3M4 19c3 1.5 6-1 8-5 2 4 5 6.5 8 5" /></>) },
  { key: 'transport', title: 'School transport', text: null, icon: icon(<><path d="M4 5h13l3 6v6H4zM4 11h16M10 5v6" /><circle cx="8" cy="18" r="2" /><circle cx="16.5" cy="18" r="2" /></>) },
];
