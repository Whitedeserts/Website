export type Honour = {
  title: string;
  institution: string;
  /** Display year or range, e.g. "2017" or "2010–2012". */
  year: string;
  /** Shown in the featured distinctions. */
  featured?: boolean;
  /** The single most prominent distinction, shown with a photograph. */
  spotlight?: boolean;
  description?: string;
  url?: string;
  /** Small institutional mark shown beside featured distinctions. */
  logo?: string;
};

const logos = {
  ucalgary: '/logos/university-of-calgary.webp',
  esriCanada: '/logos/esri-canada.webp',
  prodigy: '/logos/prodigy.webp',
  lund: '/logos/lund-university.webp',
};

// Ordered from most recent to oldest.
export const honours: Honour[] = [
  {
    title: 'Fellow of the Royal Canadian Geographical Society (FRCGS)',
    institution: 'Royal Canadian Geographical Society',
    year: '2026',
    featured: true,
    spotlight: true,
    description:
      'Elected to the College of Fellows, a community dedicated to advancing geographic knowledge, research, exploration and education.',
    url: 'https://rcgs.org/',
  },
  {
    title: 'PRODIGY Fellow',
    institution: 'Pacific Rim Ocean Data Mobilization & Technology Program',
    year: '2021',
    featured: true,
    description: 'Fellowship connecting ocean science with data mobilization and technology.',
    logo: logos.prodigy,
  },
  {
    title: 'Geography Department Excellent Research Award',
    institution: 'University of Calgary',
    year: '2020',
    featured: true,
    description: 'Departmental recognition for research excellence in Geography.',
    logo: logos.ucalgary,
  },
  {
    title: "Dean's Doctoral Scholarship",
    institution: 'University of Calgary',
    year: '2019',
    featured: true,
    description: 'Awarded in support of my doctoral research.',
    logo: logos.ucalgary,
  },
  {
    title: 'Student Educational Fellowship',
    institution: 'University of Manitoba',
    year: '2019',
  },
  {
    title: 'Best Oral Presentation Award',
    institution: 'Annual Geography Department Conference, University of Calgary',
    year: '2018',
  },
  {
    title: 'ArcticNet Student Training Fund Awards',
    institution: 'ArcticNet',
    year: '2016, 2018',
  },
  {
    title: 'Esri Canada GIS Scholarship',
    institution: 'Esri Canada',
    year: '2017',
    featured: true,
    description:
      'Received as a doctoral student, five years before joining Esri Canada, where I now work as a Lead Data Scientist.',
    logo: logos.esriCanada,
  },
  {
    title: 'Maritime Awards Society of Canada Graduate Scholarship',
    institution: 'Maritime Awards Society of Canada',
    year: '2017',
  },
  {
    title: 'Eyes High International Doctoral Scholarship',
    institution: 'University of Calgary',
    year: '2016',
  },
  {
    title: 'John W. Davies Memorial Award',
    institution: 'University of Calgary',
    year: '2016',
  },
  {
    title: 'EU Bridge Building Scholarship',
    institution: 'Lund University, Sweden',
    year: '2010–2012',
    featured: true,
    description: 'Supported my M.Sc. in Geomatics at Lund University.',
    logo: logos.lund,
  },
  {
    title: 'Top Student Fellowship',
    institution: 'Beni-Suef University',
    year: '2009',
  },
  {
    title: 'Faculty Excellence Student Award',
    institution: 'Beni-Suef University',
    year: '2005, 2006, 2007',
  },
];

export const spotlightHonour = honours.find((honour) => honour.spotlight);
export const featuredHonours = honours.filter((honour) => honour.featured && !honour.spotlight);
