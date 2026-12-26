import { SITE_IMAGES, siteImageSrc, siteImageSrcSet, type SiteImageName, type SiteImageSpec } from "@/lib/site-images"

type SiteImageProps = {
  /** Key of lib/site-images.ts — a name with no files is a type error. */
  name: SiteImageName
  /** Short description, or "" for a purely decorative image (it is then hidden from assistive tech). */
  alt: string
  /** CSS width the image is shown at, so the browser can pick the half or full file. */
  sizes?: string
  /** Above-the-fold image (the LCP candidate): load eagerly at high priority. */
  priority?: boolean
  /** Classes for the <img>. */
  className?: string
  /** Classes for the wrapping <picture> (positioning, theme show/hide). */
  pictureClassName?: string
}

/**
 * The one way to render an illustration from public/images/: AVIF with a WebP
 * fallback, half/full `srcset`, and explicit width/height so nothing shifts
 * while it loads.
 */
export function SiteImage({ name, alt, sizes = "100vw", priority = false, className, pictureClassName }: SiteImageProps) {
  const spec: SiteImageSpec = SITE_IMAGES[name]
  const decorative = alt === ""

  return (
    <picture className={pictureClassName}>
      {spec.avif ? <source type="image/avif" srcSet={siteImageSrcSet(name, "avif")} sizes={sizes} /> : null}
      <img
        src={siteImageSrc(name)}
        srcSet={siteImageSrcSet(name, "webp")}
        sizes={sizes}
        alt={alt}
        aria-hidden={decorative ? true : undefined}
        width={spec.width}
        height={spec.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    </picture>
  )
}
