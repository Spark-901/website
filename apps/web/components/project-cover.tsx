import { cn } from "@/lib/utils"
import { SparkLogo } from "@/components/spark-logo"
import { SiteImage } from "@/components/site-image"
import type { SiteImageName } from "@/lib/site-images"

type ProjectCoverProps = {
  name: string
  category?: string
  className?: string
  /** Accessible label; defaults to “Preview of {name}” */
  label?: string
  /** Illustration from lib/site-images.ts. Without one, the branded gradient is used. */
  coverImage?: SiteImageName
}

/**
 * Branded project cover — replaces broken placeholder image URLs.
 * Uses role="img" so crawlers/AT get a clear description without a 404 asset.
 * The illustration (when a project has one) is decorative: the wrapper carries the label.
 */
export function ProjectCover({ name, category, className, label, coverImage }: ProjectCoverProps) {
  return (
    <div
      role="img"
      aria-label={label ?? `Preview of ${name}`}
      className={cn(
        "relative flex aspect-video w-full flex-col items-center overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950 text-center",
        coverImage ? "justify-end pb-5" : "justify-center",
        className,
      )}
    >
      {coverImage ? (
        <>
          <SiteImage
            name={coverImage}
            alt=""
            sizes="(min-width: 1024px) 800px, 100vw"
            pictureClassName="absolute inset-0"
            className="h-full w-full object-cover"
          />
          {/* Darkens the lower part so the name and category stay legible on any illustration. */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/60 to-transparent"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, rgba(230,163,40,0.35), transparent 45%), radial-gradient(circle at 80% 80%, rgba(230,163,40,0.15), transparent 40%)",
            }}
            aria-hidden="true"
          />
          <SparkLogo variant="icon" size={48} iconTone="on-light" className="relative" />
        </>
      )}
      <p
        className={cn(
          "relative max-w-[90%] text-balance text-lg font-semibold tracking-tight text-white sm:text-xl",
          !coverImage && "mt-4",
        )}
      >
        {name}
      </p>
      {category ? (
        <p className="relative mt-1 text-xs font-medium uppercase tracking-wider text-brand">
          {category}
        </p>
      ) : null}
    </div>
  )
}
