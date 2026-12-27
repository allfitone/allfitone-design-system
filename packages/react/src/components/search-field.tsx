"use client"

/**
 * One line of text that narrows what is on the screen.
 *
 * It stays a native search input, so the phone shows its search keyboard, a
 * screen reader says «search» and Escape empties it where the browser does that
 * already. What it does not keep is the browser's clear mark: Chrome draws it in
 * its own blue, Firefox draws none, and no stylesheet can reach its shape. The
 * mark here is a real button with a name and a 44 px target, on every browser.
 *
 * The field wears `Input`, so it sits beside a Select or another field as one
 * family. `className` sizes the whole field; everything else goes to the input.
 */

import * as React from "react"

import { FoundationIcon } from "../icons.js"
import { cn } from "../lib/utils.js"
import { Input } from "./input.js"

type SearchFieldProps = Omit<
  React.ComponentProps<"input">,
  "children" | "defaultValue" | "onChange" | "type" | "value"
> & {
  value: string
  /** Receives the text on every keystroke, and an empty string when cleared. */
  onValueChange: (value: string) => void
  /** Accessible name of the button that empties the field. */
  clearLabel: string
}

function SearchField({
  value,
  onValueChange,
  clearLabel,
  className,
  ref,
  disabled,
  readOnly,
  ...props
}: SearchFieldProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement, [])

  const clearable = value.length > 0 && !disabled && !readOnly

  return (
    <div
      data-slot="search-field"
      className={cn("relative w-full min-w-0", className)}
    >
      <Input
        {...props}
        ref={inputRef}
        type="search"
        disabled={disabled}
        readOnly={readOnly}
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(
          "appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          clearable && "pr-11"
        )}
      />
      {clearable ? (
        <button
          type="button"
          data-slot="search-field-clear"
          aria-label={clearLabel}
          className="absolute inset-y-0 right-0 grid size-11 place-items-center rounded-lg border-0 bg-transparent text-muted-foreground outline-none transition-[color,box-shadow] hover:text-foreground focus-visible:text-foreground"
          // A press never takes the focus out of the field, so a phone keeps
          // its keyboard up and nothing that waits for a blur runs.
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            onValueChange("")
            inputRef.current?.focus()
          }}
        >
          <FoundationIcon name="close" size="sm" decorative />
        </button>
      ) : null}
    </div>
  )
}

export { SearchField }
export type { SearchFieldProps }
