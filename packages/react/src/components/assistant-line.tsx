import * as React from "react"

import { cn } from "../lib/utils.js"
import { AssistantMark, type AssistantMarkState } from "./assistant-mark.js"

/**
 * One fact from the assistant, set inside somebody else's screen: its mark and
 * a short sentence. When there is something to decide, it is an
 * `AssistantCard` instead.
 */
type AssistantLineProps = React.ComponentProps<"p"> & {
  /** The state the mark is drawn in. */
  state?: AssistantMarkState | undefined
}

function AssistantLine({
  className,
  children,
  state,
  ...props
}: AssistantLineProps) {
  return (
    <p
      data-slot="assistant-line"
      className={cn(
        "m-0 flex min-h-7 min-w-0 items-center gap-2 text-sm leading-(--afo-line-height-body) text-foreground",
        className
      )}
      {...props}
    >
      <AssistantMark size={18} state={state} />
      <span className="min-w-0">{children}</span>
    </p>
  )
}

export { AssistantLine }
export type { AssistantLineProps }
