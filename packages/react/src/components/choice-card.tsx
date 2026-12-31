"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { ForwardIcon } from "../icons.js";
import { cn } from "../lib/utils.js";

const choiceCardVariants = cva(
  "group/choice relative flex min-h-44 w-full appearance-none flex-col items-start gap-3 rounded-xl border border-border bg-card p-6 text-left text-card-foreground no-underline shadow-[var(--afo-surface-shadow)] outline-none transition-[color,background-color,border-color,box-shadow,transform] duration-[var(--afo-motion-feedback-duration)] ease-[var(--afo-motion-feedback-easing)] hover:-translate-y-px hover:border-primary hover:shadow-[var(--afo-control-shadow-hover)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
  {
    variants: {
      variant: {
        default: "bg-card",
        muted: "bg-muted",
        // One of the two or three answers to a question that fills the screen: a
        // display title, its line, and the way on at the right.
        display:
          "min-h-[5.75rem] grid grid-cols-[1fr_auto] items-center content-center gap-x-4 gap-y-1.5 rounded-[1.25rem] py-3.5 pr-5 pl-6 sm:min-h-29 sm:py-5 data-active:border-[color-mix(in_srgb,var(--primary)_55%,transparent)] data-active:bg-[linear-gradient(120deg,color-mix(in_srgb,var(--primary)_20%,var(--card)),color-mix(in_srgb,var(--primary)_6%,var(--card)))]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

type ChoiceCardProps = useRender.ComponentProps<"button"> &
  React.ComponentProps<"button"> &
  VariantProps<typeof choiceCardVariants> & {
    /** The one being pointed at or chosen. Drawn in the `display` variant only. */
    active?: boolean;
  };

function ChoiceCard({
  className,
  variant = "default",
  active = false,
  render,
  type = "button",
  ...props
}: ChoiceCardProps) {
  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(
      {
        type,
        className: cn(choiceCardVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "choice-card",
      variant,
      active,
    },
  });
}

function ChoiceCardEyebrow({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="choice-card-eyebrow"
      className={cn(
        "text-xs font-extrabold tracking-[var(--afo-letter-spacing-eyebrow)] text-[var(--afo-color-text-accent)] uppercase",
        className
      )}
      {...props}
    />
  );
}

function ChoiceCardTitle({
  className,
  ...props
}: React.ComponentProps<"strong">) {
  return (
    <strong
      data-slot="choice-card-title"
      className={cn(
        "text-xl leading-tight font-bold",
        "group-data-[variant=display]/choice:font-display group-data-[variant=display]/choice:text-3xl group-data-[variant=display]/choice:leading-none group-data-[variant=display]/choice:font-semibold group-data-[variant=display]/choice:tracking-[-0.01em] group-data-[variant=display]/choice:uppercase group-data-active/choice:text-[var(--afo-color-text-accent)]",
        className
      )}
      {...props}
    />
  );
}

function ChoiceCardDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="choice-card-description"
      className={cn(
        "text-sm leading-relaxed text-muted-foreground group-data-[variant=display]/choice:row-start-2",
        className
      )}
      {...props}
    />
  );
}

function ChoiceCardAction({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="choice-card-action"
      className={cn(
        "mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[var(--afo-color-text-accent)]",
        className
      )}
      {...props}
    >
      {children}
      <ForwardIcon decorative />
    </span>
  );
}

/** The arrow at the right of a `display` choice. Decorative: the card is the button. */
function ChoiceCardGo({
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children">) {
  return (
    <span
      data-slot="choice-card-go"
      aria-hidden="true"
      className={cn(
        "col-start-2 row-span-2 row-start-1 grid size-11 place-items-center rounded-full bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)] text-muted-foreground transition-[color,background-color] duration-[var(--afo-motion-feedback-duration)] ease-[var(--afo-motion-feedback-easing)] group-data-active/choice:bg-primary group-data-active/choice:text-primary-foreground [&_svg]:size-5",
        className
      )}
      {...props}
    >
      <ForwardIcon decorative />
    </span>
  );
}

export {
  ChoiceCard,
  ChoiceCardAction,
  ChoiceCardDescription,
  ChoiceCardEyebrow,
  ChoiceCardGo,
  ChoiceCardTitle,
  choiceCardVariants,
};
export type { ChoiceCardProps };
