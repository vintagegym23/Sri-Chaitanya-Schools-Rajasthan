export interface Theme {
  dark: string;
  bright: string;
  tint: string;
}

export interface Branch {
  slug: string;
  name: string;
  city: string;
  displayName: string;
  classes: string;
  hasSenior: boolean;
  address: string;
  phone: string | null;
  email: string | null;
  timings: string | null;
  studentCount: number | null;
  principal: { name: string | null; photo: string | null; message: string | null };
  about: string | null;
  transport: string | null;
  facilitiesConfirmed: boolean;
  theme: Theme;
  heroPhoto: string;
  affiliationNo: string | null;
  schoolCode: string | null;
  /** Overrides the address when it is too vague to pin on a map. */
  map: { url: string | null; lat: number | null; lng: number | null };
}

export interface Site {
  name: string;
  region: string;
  office: {
    name: string;
    address: string;
    phones: string[];
    email: string | null;
    hours: string | null;
  };
  admissionSession: string | null;
  social: Record<'facebook' | 'instagram' | 'youtube' | 'twitter', string | null>;
  totalStudents: number | null;
  founded: number;
  totalBranches: number;
  /** What happens after an offer, for step 4 of "From first call to first day". */
  joiningSteps: string | null;
  /** When admissions open, for the Admissions FAQ. */
  admissionDates: string | null;
  /** Documents beyond the form, birth and transfer certificates. */
  extraDocuments: string | null;
  /** Branch shown first in the home picker and enquiry form. */
  defaultBranch: string;
}

/** A news card. Null fields are waiting on the school. */
export interface NewsItem {
  kind: 'event' | 'achievement' | 'notice';
  headline: string | null;
  date: string | null;
  branch: string | null;
  summary: string | null;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  quote: string | null;
  parent: string | null;
  branch: string | null;
  image: string;
  imageAlt: string;
}
