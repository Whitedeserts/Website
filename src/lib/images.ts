import type { ResponsivePhoto } from '../data/milestones';

export const photoSrc = (photo: ResponsivePhoto, width: number) =>
  `${photo.basePath}-${width}.webp`;

export const photoSrcSet = (photo: ResponsivePhoto) =>
  photo.widths.map((width) => `${photoSrc(photo, width)} ${width}w`).join(', ');

export const largestPhotoSrc = (photo: ResponsivePhoto) =>
  photoSrc(photo, Math.max(...photo.widths));
