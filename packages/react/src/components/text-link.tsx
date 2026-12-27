import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/utils.js"

/*
 * A link that reads as part of the text around it: a client's name that opens
 * her page, the terms inside a confirmation, the day that moves a session.
 *
 * `Button variant="link"` is a button that looks quiet; it brings a button's
 * height and padding, which push a line or a table row apart. This keeps the
 * size and line height of its text and brings nothing else.
 *
 * - `accent` is a link the reader may want for its own sake, such as a policy.
 * - `inherit` is for a word that already has a place, a row's title above all.
 *   It keeps that word's ink and weight, so the row does not turn blue.
 *
 * The underline says it opens. `underline="hover"` is only for places where
 * position already says so, a list of cards or a trail of pages.
 *
 * `standalone` is for a link on its own line, which takes the 44 px target a
 * link inside a sentence is excused from. `cover` stretches the link over the
 * `Card` it titles: the whole card opens it and wears its focus, while the link
 * read aloud is still only the title. A control beside it needs its own layer.
 *
 * `TextLinkButton` is the same word when it acts instead of navigating: the day
 * of a session, which opens the dialog that moves it.
 */
const textLinkVariants = cva(
  "m-0 cursor-pointer appearance-none rounded-[var(--afo-radius-xs)] border-0 bg-transparent p-0 text-start [font-family:inherit] text-[length:inherit] leading-[inherit] tracking-[inherit] wrap-anywhere underline-offset-[3px] transition-[text-decoration-color]",
  {
    variants: {
      tone: {
        accent:
          "font-semibold text-[color:var(--afo-color-text-accent)] decoration-current",
        inherit:
          "[font-weight:inherit] text-inherit decoration-[var(--afo-color-border-default)] hover:decoration-current",
      },
      underline: {
        always: "underline",
        hover: "no-underline hover:underline hover:decoration-current",
      },
      standalone: {
        true: "inline-flex min-h-11 w-fit items-center",
        false: "inline",
      },
      cover: {
        true: "after:absolute after:inset-0 after:content-['']",
        false: "",
      },
    },
    defaultVariants: {
      tone: "accent",
      underline: "always",
      standalone: false,
      cover: false,
    },
  }
)

type TextLinkProps = useRender.ComponentProps<"a"> &
  VariantProps<typeof textLinkVariants>

function TextLink({
  className,
  tone = "accent",
  underline = "always",
  standalone = false,
  cover = false,
  render,
  ...props
}: TextLinkProps) {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          textLinkVariants({ tone, underline, standalone, cover }),
          className
        ),
      },
      props
    ),
    render,
    state: { slot: "text-link", tone, cover: Boolean(cover) },
  })
}

type TextLinkButtonProps = React.ComponentProps<"button"> &
  Omit<VariantProps<typeof textLinkVariants>, "cover">

function TextLinkButton({
  className,
  tone = "accent",
  underline = "always",
  standalone = false,
  type = "button",
  ...props
}: TextLinkButtonProps) {
  return (
    <button
      data-slot="text-link"
      data-tone={tone}
      type={type}
      className={cn(textLinkVariants({ tone, underline, standalone }), className)}
      {...props}
    />
  )
}

export { TextLink, TextLinkButton }
export type { TextLinkButtonProps, TextLinkProps }
