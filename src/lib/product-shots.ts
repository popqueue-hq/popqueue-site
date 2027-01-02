// Real captures of the PopQueue app used on the landing page, each in AVIF and WebP with a PNG fallback.
// To swap a screen, replace its files in src/assets/product (same names and sizes) and update its alt text here.
import homeAvif1440 from "@/assets/product/home-1440.avif"
import homeAvif2880 from "@/assets/product/home-2880.avif"
import homePng1440 from "@/assets/product/home-1440.png"
import homeWebp1440 from "@/assets/product/home-1440.webp"
import homeWebp2880 from "@/assets/product/home-2880.webp"
import homeMobileAvif600 from "@/assets/product/home-mobile-600.avif"
import homeMobileAvif1200 from "@/assets/product/home-mobile-1200.avif"
import homeMobilePng600 from "@/assets/product/home-mobile-600.png"
import homeMobileWebp600 from "@/assets/product/home-mobile-600.webp"
import homeMobileWebp1200 from "@/assets/product/home-mobile-1200.webp"
import kotAvif from "@/assets/product/kot-660.avif"
import kotPng from "@/assets/product/kot-330.png"
import kotWebp from "@/assets/product/kot-660.webp"
import billAvif from "@/assets/product/bill-total-770.avif"
import billPng from "@/assets/product/bill-total-385.png"
import billWebp from "@/assets/product/bill-total-770.webp"
import kitchenAvif1040 from "@/assets/product/kitchen-board-1040.avif"
import kitchenAvif2080 from "@/assets/product/kitchen-board-2080.avif"
import kitchenPng1040 from "@/assets/product/kitchen-board-1040.png"
import kitchenWebp1040 from "@/assets/product/kitchen-board-1040.webp"
import kitchenWebp2080 from "@/assets/product/kitchen-board-2080.webp"

export type Shot = {
  alt: string
  // The image's size in CSS pixels; the 2x files are twice this.
  width: number
  height: number
  avif: string
  webp: string
  png: string
}

const at = (one: string, two: string, width: number) => `${one} ${width}w, ${two} ${width * 2}w`
const retina = (file: string) => `${file} 2x`

export const HOME_SHOT: Shot = {
  alt: "The PopQueue owner home screen: sales today, bills, average bill, sales by hour and a discounts check",
  width: 1440,
  height: 900,
  avif: at(homeAvif1440, homeAvif2880, 1440),
  webp: at(homeWebp1440, homeWebp2880, 1440),
  png: homePng1440,
}

// A close crop of the same screen for phones, so the numbers stay readable.
export const HOME_SHOT_MOBILE: Shot = {
  alt: HOME_SHOT.alt,
  width: 600,
  height: 480,
  avif: at(homeMobileAvif600, homeMobileAvif1200, 600),
  webp: at(homeMobileWebp600, homeMobileWebp1200, 600),
  png: homeMobilePng600,
}

export const KOT_SHOT: Shot = {
  alt: "A kitchen ticket marked nearly late, with two dishes and a done button",
  width: 330,
  height: 286,
  avif: retina(kotAvif),
  webp: retina(kotWebp),
  png: kotPng,
}

export const BILL_SHOT: Shot = {
  alt: "A table's bill total with GST and a settle button",
  width: 385,
  height: 187,
  avif: retina(billAvif),
  webp: retina(billWebp),
  png: billPng,
}

export const KITCHEN_SHOT: Shot = {
  alt: "The kitchen screen with three tickets, one late and one nearly late",
  width: 1040,
  height: 426,
  avif: at(kitchenAvif1040, kitchenAvif2080, 1040),
  webp: at(kitchenWebp1040, kitchenWebp2080, 1040),
  png: kitchenPng1040,
}
