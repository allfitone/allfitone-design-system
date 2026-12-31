import * as React from "react"

import { cn } from "../lib/utils.js"

/**
 * The one thing to do on a page that has nothing yet: what it is, an action, and a
 * picture of what it becomes. One per page; it stays dark on either theme.
 */
function SpotlightCard({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="spotlight-card"
      data-afo-theme="dark"
      className={cn(
        "relative grid min-w-0 gap-6 overflow-hidden rounded-xl bg-[linear-gradient(120deg,color-mix(in_srgb,var(--afo-color-brand-turquoise-deep)_48%,var(--afo-color-ink-void)),color-mix(in_srgb,var(--afo-color-brand-turquoise-deep)_14%,var(--afo-color-ink-void))_70%)] p-5 pb-0 text-foreground md:min-h-[21rem] md:grid-cols-[minmax(17.5rem,0.8fr)_1.2fr] md:gap-10 md:pr-0 md:pl-8",
        className
      )}
      {...props}
    />
  )
}

function SpotlightCardCopy({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="spotlight-card-copy"
      className={cn(
        "grid max-w-[29rem] content-center justify-items-start gap-4 pt-1 md:pt-3 md:pb-8",
        className
      )}
      {...props}
    />
  )
}

function SpotlightCardTitle({
  className,
  as: Heading = "h3",
  ...props
}: React.ComponentProps<"h3"> & { as?: "h2" | "h3" }) {
  return (
    <Heading
      data-slot="spotlight-card-title"
      className={cn(
        "m-0 font-display text-[2.125rem] leading-[0.96] font-semibold tracking-[-0.02em] text-balance uppercase md:text-[2.75rem]",
        className
      )}
      {...props}
    />
  )
}

/** A capture of the product, cut by the card's edge. The copy already says it. */
function SpotlightCardMedia({
  className,
  src,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & { src: string }) {
  return (
    <div
      data-slot="spotlight-card-media"
      aria-hidden="true"
      className={cn(
        "relative min-h-[12.5rem] overflow-hidden rounded-tl-lg rounded-tr-lg bg-[var(--afo-color-ink-void)] shadow-[0_30px_70px_-20px_var(--afo-color-ink-void)] md:rounded-tr-none",
        className
      )}
      {...props}
    >
      <img
        src={src}
        alt=""
        decoding="async"
        className="absolute top-0 left-0 block h-auto w-[max(100%,30rem)] max-w-none md:w-[max(100%,41.25rem)]"
      />
    </div>
  )
}

export {
  SpotlightCard,
  SpotlightCardCopy,
  SpotlightCardMedia,
  SpotlightCardTitle,
}
