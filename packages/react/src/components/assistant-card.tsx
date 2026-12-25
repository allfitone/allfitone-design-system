import * as React from "react"

import { cn } from "../lib/utils.js"
import { AssistantMark, type AssistantMarkState } from "./assistant-mark.js"

/**
 * What the assistant says when there is something to do about it: its mark and
 * its name, one sentence, and the actions.
 *
 * **It is known by the mark and the label, not by a colour.** The signal belongs
 * to the whole product — a primary button anywhere is cyan — so a tint alone
 * would not say who is speaking.
 *
 * The card holds no words of its own. The name on the label, the sentence and
 * the actions are the product's, in its language.
 */
function AssistantCard({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="assistant-card"
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-[var(--afo-radius-panel)] border border-[color-mix(in_srgb,var(--afo-color-border-accent)_55%,transparent)] bg-card p-4 text-card-foreground shadow-[0_0_32px_color-mix(in_srgb,var(--afo-color-action-primary)_14%,transparent)]",
        className
      )}
      {...props}
    />
  )
}

type AssistantCardLabelProps = React.ComponentProps<"div"> & {
  /** The state the mark is drawn in. */
  state?: AssistantMarkState | undefined
}

function AssistantCardLabel({
  className,
  children,
  state,
  ...props
}: AssistantCardLabelProps) {
  return (
    <div
      data-slot="assistant-card-label"
      className={cn(
        "flex min-w-0 items-center gap-2 text-xs leading-(--afo-line-height-compact) font-bold tracking-[0.12em] text-[var(--afo-color-text-accent)] uppercase",
        className
      )}
      {...props}
    >
      <AssistantMark size={state === "proposing" ? 22 : 18} state={state} />
      <span className="min-w-0">{children}</span>
    </div>
  )
}

function AssistantCardTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="assistant-card-title"
      className={cn(
        "m-0 min-w-0 text-lg leading-[1.35] font-semibold text-pretty",
        className
      )}
      {...props}
    />
  )
}

function AssistantCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="assistant-card-content"
      className={cn(
        "min-w-0 text-sm leading-relaxed text-[var(--afo-color-text-secondary)]",
        className
      )}
      {...props}
    />
  )
}

function AssistantCardActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="assistant-card-actions"
      className={cn("flex min-w-0 flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

export {
  AssistantCard,
  AssistantCardActions,
  AssistantCardContent,
  AssistantCardLabel,
  AssistantCardTitle,
}
export type { AssistantCardLabelProps }
