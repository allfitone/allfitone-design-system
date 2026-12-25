import * as React from "react"

import { cn } from "../lib/utils.js"

/**
 * The assistant's mark: a dot with an open arc under it — the person, and two
 * hands held below. It is a secondary motif, like `PulseMark`, and never
 * stands in for a product logo.
 *
 * Each state changes the drawing, not only its colour: at rest the arc dims,
 * thinking breaks it into travelling dots, proposing inverts the mark on a
 * filled disc, and an alert closes the arc into a ring. So a state still reads
 * in forced colours and to someone who does not tell the signal from the
 * warning.
 *
 * The geometry is repeated in `@allfitone/react-native`. Two renderers of one
 * circle and one arc cost less than a third package to hold them.
 */
type AssistantMarkState = "rest" | "thinking" | "proposing" | "alert"

type AssistantMarkProps = Omit<React.ComponentProps<"svg">, "width" | "height"> & {
  /** Rendered width and height in pixels. */
  size?: number
  /** What the assistant is doing. Without one, the plain mark. */
  state?: AssistantMarkState | undefined
  /** Accessible name. When set, the mark is exposed as role="img". */
  label?: string
}

const DOT = { cx: 32, cy: 26, r: 9 } as const
const ARC = "M12 28 A20 20 0 0 0 52 28"
const STROKE = 6
// The mark's own box: the dot's top is at 17 and the arc's foot at 51.
const VIEW_BOX = "0 2 64 64"
// A closed ring is centred on its dot, six units above the open mark's centre.
const ALERT_VIEW_BOX = "0 -4 64 64"
// How much of the disc the inverted mark takes, about its centre.
const PROPOSING = "translate(32 34) scale(0.72) translate(-32 -34)"

function AssistantMark({
  className,
  size = 20,
  state,
  label,
  ...props
}: AssistantMarkProps) {
  return (
    <svg
      data-slot="assistant-mark"
      data-state={state}
      viewBox={state === "alert" ? ALERT_VIEW_BOX : VIEW_BOX}
      width={size}
      height={size}
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      className={cn(
        "inline-block shrink-0 align-middle text-[var(--afo-color-icon-accent)] data-[state=alert]:text-[var(--afo-color-status-warning)] data-[state=proposing]:text-[var(--afo-color-action-on-primary)]",
        className
      )}
      {...props}
    >
      {state === "proposing" ? (
        <circle
          data-slot="assistant-mark-disc"
          cx={32}
          cy={34}
          r={32}
          className="fill-[var(--afo-color-action-primary)]"
        />
      ) : null}
      {state === "alert" ? (
        <>
          <circle cx={32} cy={28} r={DOT.r} fill="currentColor" />
          <circle
            data-slot="assistant-mark-arc"
            cx={32}
            cy={28}
            r={20}
            stroke="currentColor"
            strokeWidth={STROKE}
          />
        </>
      ) : (
        <g transform={state === "proposing" ? PROPOSING : undefined}>
          <circle cx={DOT.cx} cy={DOT.cy} r={DOT.r} fill="currentColor" />
          <path
            data-slot="assistant-mark-arc"
            d={ARC}
            stroke="currentColor"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={state === "thinking" ? "2 12" : undefined}
            opacity={state === "rest" ? 0.55 : undefined}
          />
        </g>
      )}
    </svg>
  )
}

export { AssistantMark }
export type { AssistantMarkProps, AssistantMarkState }
