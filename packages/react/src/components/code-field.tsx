"use client"

/**
 * Segmented entry for a short numeric code, the web counterpart of the React
 * Native `CodeField`.
 *
 * One input, several boxes. One input per digit has to simulate backspace and
 * paste across fields, defeats `autocomplete="one-time-code"` because only one
 * field receives the code, and hands a screen reader six unlabelled inputs
 * instead of one. So a single transparent input covers the row and the boxes are
 * drawn beneath it, hidden from assistive technology.
 *
 * Only digits survive: a code is numeric, and a stray letter would draw a box the
 * person cannot clear from a number pad.
 *
 * The boxes wear the same surface, boundary and radius as `Input`, so a code sits
 * next to an email field as one family. A filled box takes the accent boundary,
 * the box that receives the next digit takes the focus boundary while the field
 * has keyboard focus, and every box takes the danger boundary when the field is
 * invalid. That box is the focus indicator: the invisible input drops the generic
 * slot ring, which would otherwise frame the whole row. Both rules live in the
 * stylesheet, because the boxes are not the input's siblings.
 *
 * `label` is the accessible name and is never drawn: the sentence above the
 * boxes already says a code was sent.
 */

import * as React from "react"

import { cn } from "../lib/utils.js"

const DEFAULT_LENGTH = 6

type CodeFieldProps = Omit<
  React.ComponentProps<"input">,
  | "value"
  | "defaultValue"
  | "onChange"
  | "type"
  | "inputMode"
  | "maxLength"
  | "pattern"
  | "children"
> & {
  /** Accessible name for the input. Never rendered. */
  label: string
  value: string
  /** Receives digits only, never longer than `length`. */
  onValueChange: (value: string) => void
  length?: number
  /**
   * Marks the field and shows the message. An empty string marks without
   * explaining, for the case where one message covers the whole form.
   */
  error?: string
}

function digitsOf(value: string, length: number) {
  return value.replace(/[^0-9]/gu, "").slice(0, length)
}

function CodeField({
  label,
  value,
  onValueChange,
  length = DEFAULT_LENGTH,
  error,
  className,
  id,
  disabled,
  autoComplete = "one-time-code",
  "aria-describedby": describedBy,
  ...props
}: CodeFieldProps) {
  const generatedId = React.useId()
  const inputId = id ?? `code-field-${generatedId}`
  const errorId = `${inputId}-error`

  const digits = digitsOf(value, length)
  const invalid = error !== undefined
  // The box that receives the next digit; the last one once the code is full.
  const active = Math.min(digits.length, length - 1)

  return (
    <div
      data-slot="code-field"
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      className={cn("flex w-full flex-col gap-2", className)}
    >
      <div className="relative">
        <input
          {...props}
          id={inputId}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete={autoComplete}
          maxLength={length}
          spellCheck={false}
          disabled={disabled}
          value={digits}
          onChange={(event) => onValueChange(digitsOf(event.target.value, length))}
          aria-label={label}
          aria-invalid={invalid || undefined}
          aria-describedby={
            cn(describedBy, error ? errorId : undefined) || undefined
          }
          data-slot="code-field-input"
          // Invisible rather than absent: a browser will not autofill a code into
          // a field it cannot see, and a real input is what makes paste,
          // selection and the accessible name work.
          className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-text appearance-none border-0 bg-transparent p-0 text-transparent caret-transparent outline-none selection:bg-transparent disabled:cursor-not-allowed"
        />
        <div
          aria-hidden="true"
          data-slot="code-field-boxes"
          className="flex gap-2 peer-disabled:opacity-50"
        >
          {Array.from({ length }, (_, index) => {
            const filled = index < digits.length
            return (
              <div
                key={index}
                data-slot="code-field-box"
                data-filled={filled || undefined}
                data-active={index === active || undefined}
                className={cn(
                  // Taller than wide, so six boxes fit a narrow phone; never under the 44 px target.
                  "flex min-h-11 min-w-0 flex-1 aspect-[0.78] items-center justify-center rounded-lg border border-input bg-accent text-foreground transition-[border-color,background-color] duration-150",
                  "font-(family-name:--afo-typography-control-font-family) font-(--afo-typography-control-font-weight) leading-none text-[length:var(--afo-font-size-2xl)] tabular-nums",
                  filled && "border-[color:var(--afo-color-border-accent)]",
                  invalid && "border-destructive bg-(--afo-danger-soft)"
                )}
              >
                {filled ? digits[index] : null}
              </div>
            )
          })}
        </div>
      </div>

      {error ? (
        <p
          id={errorId}
          data-slot="code-field-error"
          className="m-0 text-sm font-semibold text-danger-text"
        >
          {error}
        </p>
      ) : null}
    </div>
  )
}

export { CodeField }
export type { CodeFieldProps }
