/** Nested, slightly irregular elevation contours with their peak offset toward the upper right. */
export const contourPaths = (seed: number, rings: number) => {
  let value = seed * 9301 + 49297;
  const random = () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };

  const harmonics = Array.from({ length: 4 }, (_, index) => ({
    frequency: index + 2,
    phase: random() * Math.PI * 2,
    amplitude: 0.07 / (index + 1),
  }));

  const toPath = (points: [number, number][]) => {
    const at = (index: number) => points[(index + points.length) % points.length];
    let d = `M${at(0)[0].toFixed(1)},${at(0)[1].toFixed(1)}`;
    for (let index = 0; index < points.length; index += 1) {
      const [p0, p1, p2, p3] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return `${d}Z`;
  };

  return Array.from({ length: rings }, (_, ring) => {
    const t = (ring + 1) / rings;
    const radius = 30 + t * 170;
    const centreX = 230 - (1 - t) * 40;
    const centreY = 170 - (1 - t) * 50;
    const points: [number, number][] = Array.from({ length: 28 }, (_, step) => {
      const angle = (step / 28) * Math.PI * 2;
      const wobble = harmonics.reduce(
        (total, wave) => total + wave.amplitude * Math.sin(wave.frequency * angle + wave.phase + t),
        0,
      );
      const r = radius * (1 + wobble * (0.6 + t));
      return [centreX + Math.cos(angle) * r * 1.25, centreY + Math.sin(angle) * r];
    });
    return { d: toPath(points), index: ring };
  });
};

/**
 * The same contours as an SVG data URI, faded toward the edges. Intended for CSS `mask-image`
 * so the visible colour comes from the element's background and follows the theme.
 */
export const contourMaskUri = (seed: number, rings: number) => {
  const paths = contourPaths(seed, rings)
    .map(({ d, index }) => `<path d="${d}" stroke-width="${index % 4 === 3 ? 1.4 : 0.8}"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 340"><defs><radialGradient id="f" gradientUnits="userSpaceOnUse" cx="230" cy="170" r="240"><stop offset="0.45" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><g fill="none" stroke="url(#f)">${paths}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
