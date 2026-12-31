import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"

import { cn } from "../lib/utils.js"

/*
 * The strip of pages one thing has: a client's card, her profile, her sessions.
 *
 * It looks like `Tabs`, because to the reader it is the same gesture, and it is
 * not `Tabs`: each entry is an address, so it can be opened in a new window,
 * bookmarked and gone back from. Use `Tabs` when the choice swaps a panel on
 * the page the reader is already on.
 *
 * The entry the reader is on takes `aria-current`: `page` when it is this
 * page, `true` when this page lives under it. Selection is said with weight and
 * a rail, never by colour alone. The strip wraps rather than scrolls, for the
 * reason `Tabs` gives.
 */

type NavTabsProps = Omit<React.ComponentProps<"nav">, "aria-label"> & {
  /** Names the landmark: what these pages belong to. */
  "aria-label": string
}

function NavTabs({ className, ...props }: NavTabsProps) {
  return (
    <nav
      data-slot="nav-tabs"
      className={cn(
        "flex min-h-11 w-full min-w-0 flex-wrap items-center gap-x-[1.125rem] border-b border-border text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function NavTabsLink({
  className,
  render,
  ...props
}: useRender.ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "relative inline-flex min-h-11 items-center justify-center gap-1.5 rounded-[var(--afo-radius-xs)] px-px py-2 font-bold whitespace-nowrap text-muted-foreground no-underline transition-[color] hover:text-foreground aria-[current]:text-foreground",
          "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity after:content-[''] aria-[current]:after:opacity-100 forced-colors:after:bg-[Highlight]",
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "nav-tabs-link" },
  })
}

export { NavTabs, NavTabsLink }
export type { NavTabsProps }
