/**
 * Every illustration shipped in public/images/, with its real pixel size.
 *
 * `images.unoptimized` is on (next.config.ts), so nothing resizes at runtime:
 * each asset is committed pre-sized as
 *   public/images/<name>.webp            full width
 *   public/images/<name>-<halfWidth>.webp  half width (when halfWidth is set)
 * plus the same two as .avif when `avif` is true.
 *
 * Render through components/site-image.tsx. `SiteImageName` makes a typo a
 * type error; scripts/validate-link-integrity.mjs (check "site-image") reads
 * this map and fails when a declared file is missing from public/images/ or a
 * file there is not declared here. Keep ONE entry per line: the gate parses it.
 */
export interface SiteImageSpec {
  width: number
  height: number
  /** Width of the smaller variant (file suffix), or null when only the full size ships. */
  halfWidth: number | null
  avif: boolean
}

export const SITE_IMAGES = {
  "hero-light": { width: 2400, height: 1200, halfWidth: 1200, avif: true },
  "hero-dark": { width: 2400, height: 1200, halfWidth: 1200, avif: true },
  "about-memphis": { width: 1600, height: 1600, halfWidth: 800, avif: true },
  "why-before": { width: 1600, height: 1200, halfWidth: 800, avif: true },
  "why-after": { width: 1600, height: 1200, halfWidth: 800, avif: true },
  "cover-volunteer-scheduler": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "cover-grant-tracker": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "cover-impact-dashboard": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "cover-community-hub": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "cover-civic-archive": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "cover-general": { width: 1600, height: 900, halfWidth: 800, avif: true },
  "step-1": { width: 800, height: 800, halfWidth: 256, avif: false },
  "step-2": { width: 800, height: 800, halfWidth: 256, avif: false },
  "step-3": { width: 800, height: 800, halfWidth: 256, avif: false },
  "header-volunteer": { width: 2000, height: 1000, halfWidth: 1000, avif: true },
  "header-transparency": { width: 2000, height: 1000, halfWidth: 1000, avif: true },
  "header-ask-archive": { width: 2000, height: 1000, halfWidth: 1000, avif: true },
  "cta-band": { width: 2400, height: 800, halfWidth: 1200, avif: true },
  "empty-stories": { width: 1200, height: 900, halfWidth: null, avif: true },
} as const satisfies Record<string, SiteImageSpec>

export type SiteImageName = keyof typeof SITE_IMAGES

export const SITE_IMAGE_DIR = "/images"

type SiteImageFormat = "webp" | "avif"

/** `srcset` value for one format: half width first (when it exists), then full. */
export function siteImageSrcSet(name: SiteImageName, format: SiteImageFormat): string {
  const spec: SiteImageSpec = SITE_IMAGES[name]
  const full = `${SITE_IMAGE_DIR}/${name}.${format} ${spec.width}w`
  if (spec.halfWidth === null) return full
  return `${SITE_IMAGE_DIR}/${name}-${spec.halfWidth}.${format} ${spec.halfWidth}w, ${full}`
}

/** Fallback `src` (full-size WebP). */
export function siteImageSrc(name: SiteImageName): string {
  return `${SITE_IMAGE_DIR}/${name}.webp`
}
