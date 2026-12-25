/** Generates a CSS `linear()` easing curve from a damped harmonic oscillator. */
export function makeSpring(damping = 0.58, w0 = 11.5, steps = 44): string {
  const wd = w0 * Math.sqrt(1 - damping * damping);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const v =
      1 -
      Math.exp(-damping * w0 * t) *
        (Math.cos(wd * t) + ((damping * w0) / wd) * Math.sin(wd * t));
    pts.push(i === 0 ? "0" : i === steps ? "1" : v.toFixed(4));
  }
  return `linear(${pts.join(", ")})`;
}
