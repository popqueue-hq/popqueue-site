import wordmarkUrl from "@/assets/brand/popqueue-wordmark-plum.svg"
import { BRAND_NAME } from "@/lib/brand"

// The approved pop-dot wordmark, used as drawn (never set in a font). The name from src/lib/brand.ts is its text
// alternative, so screen readers and search engines still read it.
export function Logo() {
  return (
    <img
      src={wordmarkUrl}
      alt={BRAND_NAME}
      width={1440}
      height={330}
      draggable={false}
      className="block h-8 w-auto select-none sm:h-9"
    />
  )
}
