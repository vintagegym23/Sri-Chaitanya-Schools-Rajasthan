/**
 * Main-menu panels. Descriptions come from design/branch-pages.html (Header).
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
    { label: 'Our founders', href: '/about#founders', description: 'Dr. B. S. Rao and Dr. Jhansi Lakshmi Bai.' },
    { label: 'Vision and mission', href: '/about#vision', description: 'What we want every child to leave school with.' },
    { label: 'What we value', href: '/about#values', description: 'Morals, values, ethics, problem solving and a positive attitude.' },
  ],
};

export const academicsPanel: MenuPanel = {
  label: 'Academics',
  image: '/images/boys-studying.jpg',
  items: [
    { label: 'Stages', href: '/academics#stages', description: 'Nursery, Primary, Middle and Senior.' },
    { label: 'Syllabus', href: '/academics#syllabus', description: 'CBSE, taught by teams of subject teachers.' },
    { label: 'Learning by doing', href: '/academics#doing', description: 'Projects, labs and audio-visual lessons.' },
    { label: 'Yoga and wellness', href: '/academics#yoga', description: 'Calm, focus and confidence, built into school life.' },
    { label: 'Smart Living', href: '/academics#smart', description: 'Our programme for character and life skills.' },
  ],
};

/**
 * Plain links in the header and phone menu. News & Events is left out of the
 * navbar on purpose (client decision); it is reached from the footer.
 */
export const mainLinks = [
  { label: 'Admissions', href: '/admissions' },
  { label: 'Public Disclosure', href: '/public-disclosure' },
  { label: 'Contact Us', href: '/contact' },
];
