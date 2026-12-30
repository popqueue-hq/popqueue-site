import { BRAND_NAME } from "@/lib/brand"

// The brand's name as live text, so it follows src/lib/brand.ts. A new logo mark joins it once one is designed.
export function Logo() {
  return <span className="font-heading text-2xl font-semibold tracking-tight text-primary sm:text-[1.7rem]">{BRAND_NAME}</span>
}
