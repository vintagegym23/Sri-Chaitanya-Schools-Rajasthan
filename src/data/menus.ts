/**
 * Main-menu panels. Descriptions marked null were not in the approved design
 * and are waiting on the school.
 */
export interface MenuItem {
  label: string;
  href: string;
  description: string | null;
}

export interface MenuPanel {
  label: string;
  image: string;
  items: MenuItem[];
}

export const aboutPanel: MenuPanel = {
  label: 'About Us',
  image: '/images/girls-listening.jpg',
  items: [
    { label: 'Our story', href: '/about#story', description: 'How two doctors came home and started a school group in 1986.' },
    { label: 'Our founders', href: '/about#founders', description: null },
    { label: 'Vision and mission', href: '/about#vision', description: null },
    { label: 'What we value', href: '/about#values', description: null },
  ],
};

export const academicsPanel: MenuPanel = {
  label: 'Academics',
  image: '/images/boys-studying.jpg',
  items: [
    { label: 'Stages', href: '/academics#stages', description: 'Nursery, Primary, Middle and Senior.' },
    { label: 'Syllabus', href: '/academics#syllabus', description: null },
    { label: 'Learning by doing', href: '/academics#doing', description: null },
    { label: 'Yoga and wellness', href: '/academics#yoga', description: null },
    { label: 'Smart Living', href: '/academics#smart', description: null },
  ],
};

export const mainLinks = [
  { label: 'Admissions', href: '/admissions' },
  { label: 'News & Events', href: '/news' },
  { label: 'Public Disclosure', href: '/public-disclosure' },
  { label: 'Contact Us', href: '/contact' },
];
