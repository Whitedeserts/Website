export type AffiliationCategory =
  'Academic appointment' | 'Advisory role' | 'Research membership' | 'Professional fellowship';

export type Affiliation = {
  id: string;
  category: AffiliationCategory;
  role: string;
  organization: string;
  unit?: string;
  /** Only set when a start year has been confirmed. */
  since?: string;
  summary: string;
  contributions?: string[];
  url?: string;
  logo?: string;
};

const logos = {
  ucalgary: '/logos/university-of-calgary.webp',
  sait: '/logos/sait.svg',
  mru: '/logos/mount-royal-university.svg',
  rcgs: '/logos/royal-canadian-geographical-society.svg',
};

export const affiliations: Affiliation[] = [
  {
    id: 'ucalgary-adjunct-professor',
    category: 'Academic appointment',
    role: 'Adjunct Professor',
    organization: 'University of Calgary',
    unit: 'Department of Geography',
    since: '2025',
    summary:
      'Bridging academia and industry through teaching, research collaboration, student mentorship and the application of emerging geospatial technologies to real-world challenges.',
    contributions: [
      'Teaching undergraduate and graduate students in GIS, remote sensing, spatial data science and applied geospatial technologies.',
      'Mentoring students on research projects, technical skills and career pathways.',
      'Supporting the application of geospatial methods to environmental and societal challenges.',
      'Connecting coursework with industry practice through applied workflows, case studies and emerging technologies.',
    ],
    url: 'https://arts.ucalgary.ca/geography/',
    logo: logos.ucalgary,
  },
  {
    id: 'sait-program-advisory-committee',
    category: 'Advisory role',
    role: 'Program Advisory Committee Member',
    organization: 'Southern Alberta Institute of Technology (SAIT)',
    unit: 'Bachelor of Applied Technology Geographic Information Systems (BGIS)',
    since: '2025',
    summary:
      'Advising on geospatial curriculum, emerging technologies, industry standards and evolving workforce needs to strengthen the connection between GIS education and professional practice.',
    contributions: [
      'Advising on curriculum alignment with industry standards.',
      'Providing insight into emerging geospatial technologies and technological change.',
      'Helping align academic programming with evolving GIS employment requirements.',
    ],
    url: 'https://www.sait.ca/programs-and-courses/degrees/bachelor-of-applied-technology-geographic-information-systems',
    logo: logos.sait,
  },
  {
    id: 'mru-sds-industry-board',
    category: 'Advisory role',
    role: 'Industry Board Member',
    organization: 'Mount Royal University (MRU)',
    unit: 'Spatial Data Science (SDS) Program',
    since: '2025',
    summary:
      'Providing industry perspective to help connect GIS, programming and data analytics education with real-world geospatial practice and career pathways.',
    url: 'https://mru.ca/SDS',
    logo: logos.mru,
  },
  {
    id: 'ucalgary-water-institute',
    category: 'Research membership',
    role: 'Member',
    organization: 'Water Institute, University of Calgary',
    since: '2026',
    summary:
      'Part of an interdisciplinary research community focused on water and its environmental and societal challenges.',
    url: 'https://researchdirectory.ucalgary.ca/water-institute/people',
    logo: logos.ucalgary,
  },
  {
    id: 'rcgs-fellow',
    category: 'Professional fellowship',
    role: 'Fellow',
    organization: 'Royal Canadian Geographical Society',
    since: '2026',
    summary:
      'Member of the College of Fellows, a community dedicated to advancing geographic knowledge and understanding.',
    url: 'https://rcgs.org/',
    logo: logos.rcgs,
  },
];
