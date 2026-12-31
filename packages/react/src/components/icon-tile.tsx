import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/utils.js"

/*
 * The small square an icon sits on at the start of a notice or a row, so the
 * eye finds where each one begins.
 *
 * It is decoration: the words beside it say everything, so it is hidden from
 * assistive technology. `warning` is for the one notice where somebody is
 * waiting; used on every notice it says nothing.
 *
 * It is not a button. A pressable icon is `IconButton`.
 */
const iconTileVariants = cva(
  "inline-grid size-8 shrink-0 place-items-center rounded-[var(--afo-radius-md)] [&_svg]:shrink-0",
  {
    variants: {
      tone: {
        accent:
          "bg-[var(--afo-color-accent-tonal)] text-[color:var(--afo-color-icon-accent)]",
        warning:
          "bg-[color-mix(in_srgb,var(--afo-color-status-warning)_16%,transparent)] text-[color:var(--afo-color-status-warning)]",
      },
    },
    defaultVariants: {
      tone: "accent",
    },
  }
)

type IconTileProps = Omit<React.ComponentProps<"span">, "aria-hidden"> &
  VariantProps<typeof iconTileVariants>

function IconTile({ className, tone = "accent", ...props }: IconTileProps) {
  return (
    <span
      data-slot="icon-tile"
      data-tone={tone}
      aria-hidden="true"
      className={cn(iconTileVariants({ tone }), className)}
      {...props}
    />
  )
}

export { IconTile }
export type { IconTileProps }
