import * as React from "react"

import { BrandLogo } from "../brand.js"
import { cn } from "../lib/utils.js"

type IdentityCardProps = Omit<
  React.ComponentProps<"div">,
  "children" | "title"
> & {
  /** What the product calls this, beside the mark: «Fitness ID». */
  label: React.ReactNode
  /** The person's whole name. It is the heading of whatever follows. */
  name: string
  /** One line under the name: «Cliente desde el 30 de diciembre de 2026». */
  line?: React.ReactNode
  /** The one thing at the other end of the top line: a handle, or a `Badge`. */
  trailing?: React.ReactNode
  /** The level of the name in the page's outline. */
  as?: "h1" | "h2" | "h3"
}

/**
 * Who a person is, on the one object she carries between products: the same card
 * `@allfitone/react-native/identity-card` draws on her phone.
 *
 * It says her name and what the product calls this, and nothing else. No picture,
 * no figures and no chart: what she has done is on the page around it. The mark
 * is the only accent, and the card holds no words of its own.
 *
 * It stays dark on either theme, and it keeps a bank card's proportion until a
 * long name needs more height; then it grows, so nothing on it is ever cut.
 */
function IdentityCard({
  className,
  label,
  name,
  line,
  trailing,
  as: Heading = "h2",
  ...props
}: IdentityCardProps) {
  return (
    <div
      data-slot="identity-card"
      data-afo-theme="dark"
      className={cn(
        "@container/identity-card w-full min-w-0 rounded-[26px] border border-transparent text-foreground",
        className
      )}
      {...props}
    >
      <div
        data-slot="identity-card-body"
        className="flex aspect-[1.586] flex-col justify-between gap-4 p-[22px]"
      >
        <div
          data-slot="identity-card-top"
          className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm leading-(--afo-line-height-compact) font-bold"
        >
          <span className="flex items-center gap-2">
            <BrandLogo variant="cyan" height={18} aria-hidden="true" />
            {label}
          </span>
          {trailing === undefined || trailing === null ? null : (
            <span
              data-slot="identity-card-trailing"
              className="min-w-0 wrap-anywhere text-[var(--afo-color-text-secondary)]"
            >
              {trailing}
            </span>
          )}
        </div>
        <div className="grid min-w-0 gap-2">
          <Heading
            data-slot="identity-card-name"
            className="m-0 min-w-0 font-display text-[2.25rem] leading-none font-semibold tracking-[-0.01em] text-balance wrap-anywhere uppercase @min-[19rem]/identity-card:text-[2.875rem]"
          >
            {name}
          </Heading>
          {line === undefined || line === null ? null : (
            <p
              data-slot="identity-card-line"
              className="m-0 min-w-0 text-sm leading-(--afo-line-height-compact) font-semibold text-pretty text-[var(--afo-color-text-secondary)]"
            >
              {line}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export { IdentityCard }
export type { IdentityCardProps }
