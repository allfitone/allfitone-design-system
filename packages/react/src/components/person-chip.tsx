import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "../lib/utils.js"
import { Avatar, AvatarFallback } from "./avatar.js"

/*
 * A person named inside something else: who a notice is about, and why she is
 * in it. Her initials, her name and a short detail, in one pill.
 *
 * It opens her page when it is rendered as a link and is plain text when there
 * is no page to open. It is not the React Native `Chip`, which declares a
 * choice: this one selects nothing.
 *
 * Without `initials` there is no avatar, for a contact that is not a person
 * yet, such as an invitation sent to a masked address.
 */

const chipClasses =
  "inline-flex min-h-11 max-w-full items-center gap-2 rounded-[var(--afo-radius-pill)] px-4 py-1 text-xs text-inherit no-underline transition-colors [a]:hover:bg-[var(--afo-color-accent-tonal)] [a]:focus-visible:bg-[var(--afo-color-accent-tonal)]"

type PersonChipProps = Omit<useRender.ComponentProps<"span">, "children"> & {
  name: string
  /** One or two letters. Leave it out for a contact that is not a person yet. */
  initials?: string | undefined
  /** Why she is here, in a few words: «since 11 Nov». */
  detail?: React.ReactNode
}

function PersonChip({
  className,
  detail,
  initials,
  name,
  render,
  ...props
}: PersonChipProps) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          chipClasses,
          "bg-[var(--afo-color-background-surface-subtle)]",
          initials && "ps-1",
          className
        ),
        children: (
          <>
            {initials ? (
              <Avatar decorative size="sm">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            ) : null}
            <span
              data-slot="person-chip-text"
              className="inline-flex min-w-0 flex-wrap gap-x-1"
            >
              {/* A masked contact is one unbroken token, so it may break anywhere. */}
              <strong
                data-slot="person-chip-name"
                className="font-semibold wrap-anywhere"
              >
                {name}
              </strong>
              {detail ? (
                <span
                  data-slot="person-chip-detail"
                  className="text-muted-foreground before:content-['·_']"
                >
                  {detail}
                </span>
              ) : null}
            </span>
          </>
        ),
      },
      props
    ),
    render,
    state: { slot: "person-chip" },
  })
}

/** What a row of chips leaves out, «and 7 more»: a link when a page lists them. */
function PersonChipMore({
  className,
  render,
  ...props
}: useRender.ComponentProps<"span">) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      { className: cn(chipClasses, "text-muted-foreground", className) },
      props
    ),
    render,
    state: { slot: "person-chip-more" },
  })
}

export { PersonChip, PersonChipMore }
export type { PersonChipProps }
