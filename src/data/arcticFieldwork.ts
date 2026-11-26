export type ArcticImage = {
  /** File name in public/arctic (original JPEG); optimized copies live in public/arctic/web. */
  name: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const arcticImageWidths = [800, 1600];

export const arcticSrc = (image: ArcticImage, width: number) =>
  `/arctic/web/${image.name}-${width}.webp`;

export const arcticSrcSet = (image: ArcticImage) =>
  arcticImageWidths.map((width) => `${arcticSrc(image, width)} ${width}w`).join(', ');

// Dimensions are those of the 1600px copies.
export const arcticImages: ArcticImage[] = [
  {
    name: 'img-6783',
    alt: 'A walrus with long tusks resting on a floe of sea ice surrounded by blue meltwater.',
    caption: 'A walrus hauled out on sea ice.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'mohamed-ahmed-gac',
    alt: 'The bow of a Canadian Coast Guard icebreaker moving through melting sea ice under a blue sky.',
    caption: 'Melting sea ice from the bow of a research icebreaker.',
    width: 1600,
    height: 970,
  },
  {
    name: 'p1120733',
    alt: 'Three people in orange survival suits smiling in a small boat, with an iceberg reflected in calm water behind them.',
    caption: 'Members of the field team in front of an iceberg.',
    width: 1600,
    height: 900,
  },
  {
    name: 'dsc-0934a',
    alt: 'A polar bear walking across snow-covered sea ice.',
    caption: 'A polar bear on the sea ice.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'img-0957',
    alt: 'Two researchers in red Canadian Coast Guard survival suits holding a Niskin bottle for water sampling in a small boat.',
    caption: 'Sampling from a Niskin Bottle from a small boat.',
    width: 1600,
    height: 1200,
  },
  {
    name: 'p1120730',
    alt: 'A large iceberg and its reflection on still grey water.',
    caption: 'An iceberg on still water.',
    width: 1600,
    height: 900,
  },
  {
    name: 'img-4736',
    alt: 'Aerial view of people in a personnel basket being lowered by crane onto broken sea ice beside a ship.',
    caption: 'Lowering the team onto the ice by crane basket.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'img-4775',
    alt: 'A person in a yellow survival suit standing on snow-covered ice in front of a red and white Canadian Coast Guard icebreaker.',
    caption: 'On the ice beside a Canadian Coast Guard icebreaker.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'img-4693',
    alt: 'An airboat on sea ice with a person standing beside it and a Canadian Coast Guard icebreaker in the background.',
    caption: 'An airboat and icebreaker on the sea ice.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'img-4660',
    alt: 'Colourful sampling equipment laid out on flat sea ice, with an icebreaker in the distance.',
    caption: 'Equipment laid out on the ice near the ship.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'p1120854',
    alt: 'A small boat leaving a white wake across deep blue open water scattered with ice.',
    caption: 'A small boat crossing open water.',
    width: 1600,
    height: 900,
  },
  {
    name: 'img-0474',
    alt: 'A red helicopter parked on snow-covered sea ice dotted with dark melt holes, with two people standing nearby.',
    caption: 'A helicopter landing on the sea ice.',
    width: 1600,
    height: 2133,
  },
  {
    name: 'img-4551',
    alt: 'Waves breaking over the bow of an icebreaker in rough grey seas.',
    caption: 'Heavy seas over the bow.',
    width: 1600,
    height: 1067,
  },
  {
    name: 'p1120616',
    alt: 'A blue iceberg floating on a calm sea under a cloudy sky.',
    caption: 'An iceberg on a calm sea.',
    width: 1600,
    height: 900,
  },
  {
    name: 'img-0931',
    alt: 'Aerial view of a red and white Canadian Coast Guard icebreaker under way on dark water.',
    caption: 'A Canadian Coast Guard icebreaker under way.',
    width: 1600,
    height: 1200,
  },
  {
    name: 'p1120134',
    alt: 'View over the bow of an icebreaker across calm water with scattered ice and sunlit clouds.',
    caption: 'Calm water and scattered ice from the bow.',
    width: 1600,
    height: 1068,
  },
  {
    name: 'amundsen2',
    alt: 'A ship anchored offshore beyond a flat green tundra coastline.',
    caption: 'The ship offshore from the tundra coast.',
    width: 1600,
    height: 761,
  },
];
