export type ResponsivePhoto = {
  /** Public path without the `-{width}.webp` suffix. */
  basePath: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type MilestoneLink = {
  label: string;
  url: string;
};

export type Milestone = {
  id: string;
  label: string;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  location: string;
  body: string[];
  links: MilestoneLink[];
  photos: ResponsivePhoto[];
};

const rcgsPhotoWidths = [640, 1024, 1600, 2200];

export const rcgsFellowshipPhotos = {
  portrait: {
    basePath: '/milestones/rcgs-fellowship-2026/fellows-robes-globe',
    widths: rcgsPhotoWidths,
    width: 2200,
    height: 1467,
    alt: 'Mohamed Ahmed smiling in a black and gold ceremonial gown with a light-blue stole, standing beside a large floor-standing globe in a wood-panelled room.',
    caption: 'In ceremonial robes on the day of the induction, Ottawa.',
  },
  ceremony: {
    basePath: '/milestones/rcgs-fellowship-2026/induction-ceremony',
    widths: rcgsPhotoWidths,
    width: 2200,
    height: 1467,
    alt: 'Mohamed Ahmed on stage at the Royal Canadian Geographical Society induction ceremony, holding an open medal case between two people in ceremonial robes, with the names of new Fellows projected behind them.',
    caption: 'On stage at the College of Fellows induction ceremony.',
  },
  withLynnMoorman: {
    basePath: '/milestones/rcgs-fellowship-2026/globe-with-lynn-moorman',
    widths: rcgsPhotoWidths,
    width: 2200,
    height: 1467,
    alt: 'Mohamed Ahmed and Dr. Lynn Moorman, both in black and gold ceremonial gowns with light-blue stoles, standing on either side of a large floor-standing globe in a wood-panelled library.',
    caption: 'With Dr. Lynn Moorman beside the globe.',
  },
  celebration: {
    basePath: '/milestones/rcgs-fellowship-2026/library-celebration',
    widths: [640, 1024, 1200],
    width: 1200,
    height: 1600,
    alt: 'Mohamed Ahmed in ceremonial robes and a light-blue stole, smiling with both arms raised in a wood-panelled library with a chandelier, bookshelves and a large globe behind him.',
    caption: 'A lighter moment in the library, Ottawa.',
  },
  withAlexMiller: {
    basePath: '/milestones/rcgs-fellowship-2026/stage-with-alex-miller',
    widths: [640, 1024, 1200],
    width: 1200,
    height: 1600,
    alt: 'Mohamed Ahmed standing on stage beside Alex Miller, President of Esri Canada, who holds an open medal case, in front of a large screen showing a coat of arms.',
    caption: 'With Alex Miller, President of Esri Canada, at the ceremony.',
  },
} satisfies Record<string, ResponsivePhoto>;

export const milestones: Milestone[] = [
  {
    id: 'rcgs-fellowship-2026',
    label: 'Professional Milestones',
    title: 'Joining the College of Fellows',
    organization: 'Royal Canadian Geographical Society',
    date: 'November 2026',
    isoDate: '2026-11',
    location: 'Ottawa, Canada',
    body: [
      'I am honoured to have been elected a Fellow of the Royal Canadian Geographical Society (FRCGS) and to join its College of Fellows, a community dedicated to advancing geographic knowledge, research, exploration and education.',
      'Geography has been the common thread in my path, from geology and remote sensing to Arctic oceanography and geospatial AI. I look forward to contributing to the Society and the wider geographic community, and to showing how geospatial science can help address real-world challenges.',
    ],
    links: [
      { label: 'Royal Canadian Geographical Society', url: 'https://rcgs.org/' },
      { label: 'Honours & recognition', url: '/about#honours' },
    ],
    photos: [
      rcgsFellowshipPhotos.portrait,
      rcgsFellowshipPhotos.ceremony,
      rcgsFellowshipPhotos.withLynnMoorman,
      rcgsFellowshipPhotos.withAlexMiller,
    ],
  },
];
