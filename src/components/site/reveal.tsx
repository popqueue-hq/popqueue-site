import { useEffect, useRef } from "react"
import type { ComponentPropsWithoutRef, ElementType } from "react"

import { cn } from "@/lib/utils"

type RevealProps<T extends ElementType> = {
  as?: T
  // Staggers siblings: the delay in milliseconds before this one fades in.
  delay?: number
} & ComponentPropsWithoutRef<T>

// Fades and lifts its content in once, the first time it scrolls into view. The motion lives in index.css
// ([data-reveal]) and is switched off there for people who ask for reduced motion.
export function Reveal<T extends ElementType = "div">({ as, delay = 0, className, style, ...props }: RevealProps<T>) {
  const Tag: ElementType = as ?? "div"
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!("IntersectionObserver" in window)) {
      node.dataset.reveal = "shown"
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.reveal = "shown"
          observer.disconnect()
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      data-reveal="hidden"
      className={cn(className)}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
      {...props}
    />
  )
}
