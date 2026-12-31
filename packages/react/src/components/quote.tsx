import * as React from "react"

import { cn } from "../lib/utils.js"

/*
 * Words that belong to somebody else or to another screen: what a client will
 * read, or the reason a coach wrote. A rule at the start edge and the indent
 * say so, without a card around it.
 *
 * It sets no type. What it holds is `Text`, in the size its place asks for.
 */
function Quote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="quote"
      className={cn(
        "m-0 min-w-0 border-0 border-s-2 border-solid border-[var(--afo-color-border-default)] ps-4 wrap-anywhere",
        className
      )}
      {...props}
    />
  )
}

export { Quote }
