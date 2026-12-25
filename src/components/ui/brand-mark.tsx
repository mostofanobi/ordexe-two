// Single source of truth for the logo outline: the flat SVG below and the
// 3D version (BrandMark3D) both use it.
export const BRAND_MARK_PATH =
("M 205.63 237.83 C 198.66 244.46 189.10 245.21 179.53 244.45 C 170.23 243.71 161.51 240.61 153.36 236.22 C 145.03 231.73 136.61 228.05 127.43 227.51 C 118.02 226.96 109.11 228.68 100.64 233.18 C 92.34 237.58 84.44 242.51 75.92 244.98 C 65.78 247.91 58.39 244.54 50.30 237.85 A 128.00 128.00 0 1 1 205.63 237.83 Z M 128.00 83.54 a 52.66 52.66 0 1 0 0 105.33 a 52.66 52.66 0 1 0 0 -105.33 Z");

export default function BrandMark({
  className = "size-3",
}: {
  className?: string;
}) {
  return (
    <svg aria-hidden viewBox="0 0 256 256" fill="none" className={className}>
      <path d={BRAND_MARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
