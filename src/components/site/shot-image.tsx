import type { Shot } from "@/lib/product-shots"
import { cn } from "@/lib/utils"

type ShotImageProps = {
  shot: Shot
  // The rendered width hint for the browser's pick from the srcset.
  sizes?: string
  // A different crop for small screens, shown below `swapBelow` px.
  small?: Shot
  swapBelow?: number
  eager?: boolean
  className?: string
}

// One real product capture, served as AVIF, then WebP, then PNG.
export function ShotImage({ shot, sizes, small, swapBelow = 640, eager = false, className }: ShotImageProps) {
  const wide = small ? `(min-width: ${swapBelow}px)` : undefined
  const smallQuery = `(max-width: ${swapBelow - 0.02}px)`
  return (
    <picture>
      {small && <source media={smallQuery} type="image/avif" srcSet={small.avif} sizes="100vw" width={small.width} height={small.height} />}
      {small && <source media={smallQuery} type="image/webp" srcSet={small.webp} sizes="100vw" width={small.width} height={small.height} />}
      <source media={wide} type="image/avif" srcSet={shot.avif} sizes={sizes} width={shot.width} height={shot.height} />
      <source media={wide} type="image/webp" srcSet={shot.webp} sizes={sizes} width={shot.width} height={shot.height} />
      <img
        src={shot.png}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        draggable={false}
        className={cn("block h-auto w-full select-none", className)}
      />
    </picture>
  )
}
