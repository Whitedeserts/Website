import type { ResponsivePhoto } from './milestones';

/** Career-wide figure supplied by Mohamed; not derived from the talks listed below. */
export const presentationCount = '100+';

export type HostType = 'academic' | 'event';

export type EngagementHost = {
  name: string;
  type: HostType;
};

export type EngagementLocation = {
  id: string;
  city: string;
  region: string;
  country: string;
  /** City-centre coordinates (WGS84). */
  latitude: number;
  longitude: number;
  hosts: EngagementHost[];
};

export const hostTypeLabels: Record<HostType, string> = {
  academic: 'Academic institution',
  event: 'Conference or industry event',
};

export type LocationMix = HostType | 'both';

export const locationMixLabels: Record<LocationMix, string> = {
  academic: 'Academic institutions',
  event: 'Conferences and events',
  both: 'Academic institutions and events',
};

export const locationMix = (hosts: { type: HostType }[]): LocationMix => {
  const types = new Set(hosts.map((host) => host.type));
  return types.size > 1 ? 'both' : (hosts[0]?.type ?? 'academic');
};

// Confirmed engagement locations. Add international locations with their own country value.
export const engagementLocations: EngagementLocation[] = [
  {
    id: 'victoria',
    city: 'Victoria',
    region: 'British Columbia',
    country: 'Canada',
    latitude: 48.4284,
    longitude: -123.3656,
    hosts: [{ name: 'University of Victoria', type: 'academic' }],
  },
  {
    id: 'vancouver',
    city: 'Vancouver',
    region: 'British Columbia',
    country: 'Canada',
    latitude: 49.2827,
    longitude: -123.1207,
    hosts: [
      { name: 'University of British Columbia', type: 'academic' },
      { name: 'ArcticNet Conference', type: 'event' },
    ],
  },
  {
    id: 'calgary',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    latitude: 51.0447,
    longitude: -114.0719,
    hosts: [
      { name: 'University of Calgary', type: 'academic' },
      { name: 'Mount Royal University', type: 'academic' },
      { name: 'Southern Alberta Institute of Technology (SAIT)', type: 'academic' },
      { name: 'Esri Canada Energy Symposium', type: 'event' },
      { name: 'GoGeomatics Expo', type: 'event' },
    ],
  },
  {
    id: 'edmonton',
    city: 'Edmonton',
    region: 'Alberta',
    country: 'Canada',
    latitude: 53.5461,
    longitude: -113.4938,
    hosts: [
      { name: 'University of Alberta', type: 'academic' },
      { name: 'Northern Alberta Institute of Technology (NAIT)', type: 'academic' },
    ],
  },
  {
    id: 'lethbridge',
    city: 'Lethbridge',
    region: 'Alberta',
    country: 'Canada',
    latitude: 49.6956,
    longitude: -112.8451,
    hosts: [{ name: 'University of Lethbridge', type: 'academic' }],
  },
  {
    id: 'saskatoon',
    city: 'Saskatoon',
    region: 'Saskatchewan',
    country: 'Canada',
    latitude: 52.1332,
    longitude: -106.67,
    hosts: [{ name: 'University of Saskatchewan', type: 'academic' }],
  },
  {
    id: 'regina',
    city: 'Regina',
    region: 'Saskatchewan',
    country: 'Canada',
    latitude: 50.4452,
    longitude: -104.6189,
    hosts: [{ name: 'University of Regina', type: 'academic' }],
  },
  {
    id: 'winnipeg',
    city: 'Winnipeg',
    region: 'Manitoba',
    country: 'Canada',
    latitude: 49.8951,
    longitude: -97.1384,
    hosts: [
      { name: 'University of Manitoba', type: 'academic' },
      { name: 'ArcticNet Conference', type: 'event' },
    ],
  },
  {
    id: 'toronto',
    city: 'Toronto',
    region: 'Ontario',
    country: 'Canada',
    latitude: 43.6532,
    longitude: -79.3832,
    hosts: [
      { name: 'University of Toronto', type: 'academic' },
      { name: 'York University', type: 'academic' },
      { name: 'ISPRS Congress', type: 'event' },
      {
        name: 'Esri Canada Education and Research Conference (University of Toronto)',
        type: 'event',
      },
    ],
  },
  {
    id: 'waterloo',
    city: 'Waterloo',
    region: 'Ontario',
    country: 'Canada',
    latitude: 43.4643,
    longitude: -80.5204,
    hosts: [{ name: 'University of Waterloo', type: 'academic' }],
  },
  {
    id: 'hamilton',
    city: 'Hamilton',
    region: 'Ontario',
    country: 'Canada',
    latitude: 43.2557,
    longitude: -79.8711,
    hosts: [{ name: 'McMaster University', type: 'academic' }],
  },
  {
    id: 'ottawa',
    city: 'Ottawa',
    region: 'Ontario',
    country: 'Canada',
    latitude: 45.4215,
    longitude: -75.6972,
    hosts: [{ name: 'University of Ottawa', type: 'academic' }],
  },
  {
    id: 'london',
    city: 'London',
    region: 'Ontario',
    country: 'Canada',
    latitude: 42.9849,
    longitude: -81.2453,
    hosts: [{ name: 'Western University', type: 'academic' }],
  },
  {
    id: 'guelph',
    city: 'Guelph',
    region: 'Ontario',
    country: 'Canada',
    latitude: 43.5448,
    longitude: -80.2482,
    hosts: [{ name: 'University of Guelph', type: 'academic' }],
  },
  {
    id: 'blue-mountains',
    city: 'The Blue Mountains',
    region: 'Ontario',
    country: 'Canada',
    latitude: 44.5014,
    longitude: -80.3164,
    hosts: [{ name: 'Esri Canada events (Blue Mountain Resort)', type: 'event' }],
  },
  {
    id: 'montreal',
    city: 'Montréal',
    region: 'Quebec',
    country: 'Canada',
    latitude: 45.5019,
    longitude: -73.5674,
    hosts: [{ name: 'McGill University', type: 'academic' }],
  },
  {
    id: 'quebec-city',
    city: 'Québec City',
    region: 'Quebec',
    country: 'Canada',
    latitude: 46.8139,
    longitude: -71.208,
    hosts: [{ name: 'ArcticNet Conference', type: 'event' }],
  },
  {
    id: 'sherbrooke',
    city: 'Sherbrooke',
    region: 'Quebec',
    country: 'Canada',
    latitude: 45.4042,
    longitude: -71.8929,
    hosts: [{ name: 'Université de Sherbrooke', type: 'academic' }],
  },
  {
    id: 'halifax',
    city: 'Halifax',
    region: 'Nova Scotia',
    country: 'Canada',
    latitude: 44.6488,
    longitude: -63.5752,
    hosts: [{ name: 'Dalhousie University', type: 'academic' }],
  },
  {
    id: 'st-johns',
    city: "St. John's",
    region: 'Newfoundland and Labrador',
    country: 'Canada',
    latitude: 47.5615,
    longitude: -52.7126,
    hosts: [{ name: 'International Workshop on Environmental Genomics (IWEG)', type: 'event' }],
  },
];

const canadianLocations = engagementLocations.filter((location) => location.country === 'Canada');

export const engagementStats = {
  academicInstitutions: new Set(
    engagementLocations.flatMap((location) =>
      location.hosts.filter((host) => host.type === 'academic').map((host) => host.name),
    ),
  ).size,
  canadianCities: canadianLocations.length,
  canadianProvinces: new Set(canadianLocations.map((location) => location.region)).size,
};

export type TopicId =
  | 'geoai'
  | 'generative-ai'
  | 'spatial-data-science'
  | 'earth-observation'
  | 'climate'
  | 'education';

export type SpeakingTopic = {
  id: TopicId;
  title: string;
  summary: string;
};

export const speakingTopics: SpeakingTopic[] = [
  {
    id: 'geoai',
    title: 'Geospatial AI & Foundation Models',
    summary:
      'Deep learning, computer vision, spatial embeddings, foundation models and intelligent feature extraction.',
  },
  {
    id: 'generative-ai',
    title: 'Generative & Agentic AI',
    summary: 'AI assistants, spatial reasoning, GIS workflow automation and agent orchestration.',
  },
  {
    id: 'spatial-data-science',
    title: 'Spatial Data Science',
    summary: 'Machine learning, spatial analytics and geographic problem-solving.',
  },
  {
    id: 'earth-observation',
    title: 'Earth Observation & Remote Sensing',
    summary: 'Satellite imagery, environmental monitoring, change detection and image analysis.',
  },
  {
    id: 'climate',
    title: 'Climate & Environmental Science',
    summary: 'Arctic environments, ocean carbon dynamics and environmental research.',
  },
  {
    id: 'education',
    title: 'The Future of Geospatial Education',
    summary: 'AI literacy, emerging geospatial skills and bridging academia and industry.',
  },
];

export type TalkType = 'Conference presentation' | 'Hands-on workshop' | 'University talk';

export type TalkLink = {
  label: string;
  url: string;
};

export type Talk = {
  id: string;
  year: number;
  /** Display date, only when confirmed. */
  date?: string;
  title: string;
  organization: string;
  type: TalkType;
  city: string;
  region: string;
  country: string;
  topics: TopicId[];
  description?: string;
  links?: TalkLink[];
  photo?: ResponsivePhoto;
  /** Show in the homepage "Selected Talks" list. */
  onHomepage?: boolean;
};

const speakingPhotoWidths = [640, 1200];

export const speakingPhotos = {
  isprs: {
    basePath: '/speaking/speaking-1',
    widths: speakingPhotoWidths,
    width: 1200,
    height: 903,
    alt: 'Mohamed Ahmed speaking from a podium at the XXV ISPRS Congress in Toronto, beside a screen showing the title slide "Advancing Geospatial Analysis with Foundation Models and LLMs in ArcGIS".',
    caption: 'XXV ISPRS Congress, Toronto, July 2026.',
  },
  geoaiInArcgis: {
    basePath: '/speaking/speaking-2',
    widths: speakingPhotoWidths,
    width: 1200,
    height: 1585,
    alt: 'Mohamed Ahmed presenting at a podium beside two panellists, with an agenda slide covering GeoAI in ArcGIS, foundation models, vision language models and trusted, explainable AI.',
    caption:
      'Presenting GeoAI in ArcGIS: imagery, foundation models, vision language models and explainable AI.',
  },
  gogeomatics: {
    basePath: '/speaking/speaking-3',
    widths: speakingPhotoWidths,
    width: 1200,
    height: 800,
    alt: 'Mohamed Ahmed presenting at the 2024 GoGeomatics Expo, gesturing towards an audience beside a slide on detecting missing roads in aerial imagery.',
    caption: 'GoGeomatics Expo, Calgary, October 2024.',
  },
  aiModels: {
    basePath: '/speaking/talk-ai-models',
    widths: speakingPhotoWidths,
    width: 1200,
    height: 900,
    alt: 'Mohamed Ahmed speaking beside a large screen in a high-rise venue, presenting a slide titled "AI Models: Pretrained & Ready-to-Use" that lists task-specific models, foundation models and Hugging Face models with example imagery outputs.',
    caption: 'Presenting pretrained and foundation AI models for geospatial imagery.',
  },
  decisionSupport: {
    basePath: '/speaking/talk-decision-support',
    widths: speakingPhotoWidths,
    width: 1200,
    height: 900,
    alt: 'Mohamed Ahmed speaking with a microphone beside a video wall showing a slide titled "From mapping to prediction to decision support", with four steps: describe, explain, predict and decide.',
    caption: 'From mapping to prediction to decision support: where GeoAI fits.',
  },
} satisfies Record<string, ResponsivePhoto>;

export const galleryPhotos: ResponsivePhoto[] = [
  speakingPhotos.decisionSupport,
  speakingPhotos.aiModels,
];

// Ordered from most recent to oldest.
export const talks: Talk[] = [
  {
    id: 'ucalgary-2026-ai-maps',
    year: 2026,
    date: 'November 2026',
    title: 'If AI Can Make Maps, Why Study Geography?',
    organization: 'University of Calgary',
    type: 'University talk',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['education', 'geoai'],
    onHomepage: true,
  },
  {
    id: 'ucalgary-geoai-series',
    year: 2026,
    date: 'November 2026',
    title: 'GeoAI in ArcGIS: Lecture Series and Hands-on Workflow',
    organization: 'University of Calgary',
    type: 'University talk',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['geoai', 'education'],
    description:
      'Guest lectures and hands-on GeoAI sessions delivered at the University of Calgary each year since 2023, from an overview of GeoAI to end-to-end deep learning workflows in ArcGIS.',
    onHomepage: true,
  },
  {
    id: 'mru-2026-sds',
    year: 2026,
    date: 'November 2026',
    title: "There's Something Spatial About Data Science",
    organization: 'Mount Royal University',
    type: 'University talk',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['spatial-data-science'],
  },
  {
    id: 'mru-2026-trends',
    year: 2026,
    date: 'October 2026',
    title: 'Future and Trends in GIS: Opportunities and Challenges',
    organization: 'Mount Royal University',
    type: 'University talk',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['education', 'geoai'],
    onHomepage: true,
  },
  {
    id: 'isprs-2026',
    year: 2026,
    date: 'July 2026',
    title: 'Advancing Geospatial Analysis with Foundation Models and LLMs in ArcGIS',
    organization: 'ISPRS Congress',
    type: 'Conference presentation',
    city: 'Toronto',
    region: 'Ontario',
    country: 'Canada',
    topics: ['geoai', 'generative-ai'],
    description:
      'How geospatial foundation models and large language models can be brought into ArcGIS workflows to advance geospatial analysis.',
    photo: speakingPhotos.isprs,
  },
  {
    id: 'usask-2026-housing',
    year: 2026,
    title: 'AI in Housing and Planning',
    organization: 'University of Saskatchewan',
    type: 'University talk',
    city: 'Saskatoon',
    region: 'Saskatchewan',
    country: 'Canada',
    topics: ['spatial-data-science'],
  },
  {
    id: 'usask-2025-water',
    year: 2025,
    date: 'January 2025',
    title: 'Mapping and Managing Water Resources Using ArcGIS',
    organization: 'University of Saskatchewan',
    type: 'University talk',
    city: 'Saskatoon',
    region: 'Saskatchewan',
    country: 'Canada',
    topics: ['spatial-data-science', 'climate'],
  },
  {
    id: 'gogeomatics-2024-roads',
    year: 2024,
    date: 'October 2024',
    title: 'Missing Road Detection Using Deep Learning Techniques',
    organization: 'GoGeomatics Expo',
    type: 'Conference presentation',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['geoai', 'earth-observation'],
    description:
      'A deep learning approach for finding roads missing from existing datasets, adding known roads to imagery as an extra band so the model learns to detect only what is missing.',
    photo: speakingPhotos.gogeomatics,
  },
  {
    id: 'gogeomatics-2024-workshop',
    year: 2024,
    date: 'October 2024',
    title: 'Detect and Classify Objects Using Deep Learning in ArcGIS',
    organization: 'GoGeomatics Expo',
    type: 'Hands-on workshop',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['geoai', 'earth-observation'],
  },
  {
    id: 'ualberta-2024-social-science',
    year: 2024,
    date: 'September 2024',
    title: 'Integrating GIS to Enhance Social Science Research',
    organization: 'University of Alberta',
    type: 'University talk',
    city: 'Edmonton',
    region: 'Alberta',
    country: 'Canada',
    topics: ['spatial-data-science'],
  },
  {
    id: 'quebec-2024-moose',
    year: 2024,
    date: 'September 2024',
    title: 'Using AI to Extract Moose from Full-Motion Video',
    organization: 'Ministère des Forêts, de la Faune et des Parcs (Québec)',
    type: 'Hands-on workshop',
    city: 'Québec City',
    region: 'Quebec',
    country: 'Canada',
    topics: ['geoai', 'earth-observation'],
  },
  {
    id: 'iweg-2024',
    year: 2024,
    date: 'June 2024',
    title: 'Mapping the Invisible Using eDNA and GIS',
    organization: 'International Workshop on Environmental Genomics (IWEG)',
    type: 'Conference presentation',
    city: "St. John's",
    region: 'Newfoundland and Labrador',
    country: 'Canada',
    topics: ['climate', 'spatial-data-science'],
  },
  {
    id: 'ubc-careers',
    year: 2024,
    date: 'May 2024',
    title: 'Ocean and GIS Careers',
    organization: 'University of British Columbia',
    type: 'University talk',
    city: 'Vancouver',
    region: 'British Columbia',
    country: 'Canada',
    topics: ['education', 'climate'],
  },
  {
    id: 'egu-2024',
    year: 2024,
    date: 'April 2024',
    title:
      'Estimating Marine Carbon Sink in an Arctic Shelf Sea Using Machine Learning and Remotely Sensed Data',
    organization: 'European Geosciences Union (EGU) General Assembly',
    type: 'Conference presentation',
    city: 'Vienna',
    region: 'Austria',
    country: 'Austria',
    topics: ['climate', 'earth-observation', 'spatial-data-science'],
    description:
      'Combining satellite imagery and reanalysis data with machine learning to estimate seawater pCO₂ and carbon uptake in Hudson Bay, where ship-based observations are sparse.',
  },
  {
    id: 'sait-2023-geoai',
    year: 2023,
    date: 'October 2023',
    title: 'GeoAI Capabilities in ArcGIS',
    organization: 'Southern Alberta Institute of Technology (SAIT)',
    type: 'University talk',
    city: 'Calgary',
    region: 'Alberta',
    country: 'Canada',
    topics: ['geoai'],
  },
  {
    id: 'western-2023-workshop',
    year: 2023,
    title: 'Object Detection Using Deep Learning',
    organization: 'Western University',
    type: 'Hands-on workshop',
    city: 'London',
    region: 'Ontario',
    country: 'Canada',
    topics: ['geoai', 'education'],
    description:
      'A hands-on session introducing participants to object detection with deep learning.',
  },
];

export const talksForHost = (hostName: string) =>
  talks.filter((talk) => talk.organization === hostName);
