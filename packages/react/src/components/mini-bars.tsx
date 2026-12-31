import * as React from "react"

import { cn } from "../lib/utils.js"

/*
 * The recent shape of a figure, drawn small beside it: the last bar is now and
 * the ones before it are how it got here.
 *
 * It has no axis, no names and no figures, so it is hidden from assistive
 * technology and must stand next to the number it belongs to. When the reader
 * needs to know what each bar says, use `BarChart` or `BarList`.
 *
 * Every bar keeps a minimum height, so a low value is not taken for a missing
 * one. A missing value (`null`) is the faintest stub, wherever it falls.
 */

/** The shortest bar drawn, as a share of the full height. */
const FLOOR = 0.1

type MiniBarsProps = Omit<
  React.ComponentProps<"span">,
  "aria-hidden" | "children"
> & {
  /** Oldest first. `null` is a period with nothing to measure. */
  values: readonly (number | null)[]
  /** The value a full bar stands for. Defaults to the largest value given. */
  max?: number
}

function MiniBars({ className, max, values, ...props }: MiniBarsProps) {
  if (values.length === 0) return null

  const ceiling = max ?? Math.max(...values.map((value) => value ?? 0))

  return (
    <span
      data-slot="mini-bars"
      aria-hidden="true"
      className={cn("inline-flex h-9 items-end gap-1", className)}
      {...props}
    >
      {values.map((value, index) => {
        const share = ceiling > 0 ? (value ?? 0) / ceiling : 0

        return (
          // Position is identity here: the bars are a series, never reordered.
          <span
            key={index}
            data-slot="mini-bars-bar"
            data-missing={value === null ? "" : undefined}
            className="w-2 rounded-[var(--afo-radius-xs)] bg-[var(--afo-color-text-accent)] opacity-35 last:opacity-100 data-missing:opacity-15 forced-colors:bg-[CanvasText]"
            style={{ height: `${Math.min(1, Math.max(FLOOR, share)) * 100}%` }}
          />
        )
      })}
    </span>
  )
}

export { MiniBars }
export type { MiniBarsProps }
