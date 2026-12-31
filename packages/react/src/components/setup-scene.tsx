"use client"

import * as React from "react"

import { cn } from "../lib/utils.js"
import { ForwardIcon } from "../icons.js"
import { Button } from "./button.js"

/**
 * What the window beside the questions is doing.
 *
 * - `wide`: the whole product, seen from a step back.
 * - `close`: nearer, while the person writes something the product shows.
 * - `message`: dimmed behind a message laid over it.
 * - `open`: the questions left and the window is the whole screen.
 */
type SetupSceneView = "wide" | "close" | "message" | "open"

type SetupSceneProps = React.ComponentProps<"div"> & {
  view: SetupSceneView
  /** The address of a texture laid over the lights, served by the product. */
  grain?: string
}

/** A dark stage around the product, on either theme. */
function SetupScene({
  className,
  view,
  grain,
  children,
  ...props
}: SetupSceneProps) {
  return (
    <div
      data-slot="setup-scene"
      data-view={view}
      data-afo-theme="dark"
      className={cn("text-foreground", className)}
      {...props}
    >
      <div data-slot="setup-scene-ground" aria-hidden="true">
        <span data-slot="setup-scene-light" />
        <span data-slot="setup-scene-light" />
        <span data-slot="setup-scene-light" />
        {grain ? (
          <span
            data-slot="setup-scene-grain"
            style={{ backgroundImage: `url("${grain}")` }}
          />
        ) : null}
      </div>
      {children}
    </div>
  )
}

/** The brand and the way out, over the questions. */
function SetupSceneTop({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header data-slot="setup-scene-top" className={cn(className)} {...props} />
  )
}

type SetupSceneAskProps =
  | ({ as?: "main" } & React.ComponentProps<"main">)
  | ({ as: "div" } & React.ComponentProps<"div">)

/** The column of questions. On a phone it is a sheet over the window. */
function SetupSceneAsk(props: SetupSceneAskProps) {
  if (props.as === "div") {
    const { as: _as, className, ...divProps } = props
    return (
      <div data-slot="setup-scene-ask" className={cn(className)} {...divProps} />
    )
  }
  const { as: _as, className, ...mainProps } = props
  return (
    <main data-slot="setup-scene-ask" className={cn(className)} {...mainProps} />
  )
}

/** One question. Give it a `key` per step, so each one enters. */
function SetupSceneStep({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="setup-scene-step" className={cn(className)} {...props} />
  )
}

function SetupSceneTitle({
  className,
  as: Heading = "h1",
  ...props
}: React.ComponentProps<"h1"> & { as?: "h1" | "h2" | "h3" }) {
  return (
    <Heading
      data-slot="setup-scene-title"
      className={cn(
        "m-0 font-display font-bold text-balance uppercase outline-none",
        className
      )}
      {...props}
    />
  )
}

function SetupSceneLead({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="setup-scene-lead"
      className={cn("m-0 text-[var(--afo-color-text-secondary)]", className)}
      {...props}
    />
  )
}

/** Holds the answers of a step, spaced from its question. */
function SetupSceneBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="setup-scene-body" className={cn(className)} {...props} />
  )
}

function SetupSceneActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div data-slot="setup-scene-actions" className={cn(className)} {...props} />
  )
}

/** The one way forward of a step: as wide as the column, with its arrow in a circle. */
function SetupSceneSubmit({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size">) {
  return (
    <Button
      type="submit"
      size="lg"
      data-setup-scene-submit=""
      className={cn(className)}
      {...props}
    >
      <span>{children}</span>
      <span data-slot="setup-scene-submit-icon" aria-hidden="true">
        <ForwardIcon decorative />
      </span>
    </Button>
  )
}

type SetupSceneWindowProps = React.ComponentProps<"div"> & {
  /** What the address bar says. Decorative. */
  address: string
  /** On a phone, how far to move the product inside the window, in pixels. */
  pan?: readonly [x: number, y: number]
}

/** The product beside the questions, in a browser window that opens at the end. */
function SetupSceneWindow({
  className,
  address,
  pan,
  style,
  children,
  ...props
}: SetupSceneWindowProps) {
  return (
    <div
      data-slot="setup-scene-window"
      className={cn(className)}
      style={
        pan
          ? ({
              ...style,
              "--afo-setup-pan-x": `${pan[0]}px`,
              "--afo-setup-pan-y": `${pan[1]}px`,
            } as React.CSSProperties)
          : style
      }
      {...props}
    >
      <div data-slot="setup-scene-window-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      {children}
    </div>
  )
}

/** The page inside the window, drawn at a laptop's width and scaled to fit. */
function SetupSceneFrame({
  className,
  title,
  ...props
}: React.ComponentProps<"iframe"> & { title: string }) {
  return (
    <iframe
      data-slot="setup-scene-frame"
      title={title}
      className={cn(className)}
      {...props}
    />
  )
}

/** Something laid over the window in the `message` view, such as an email. */
function SetupSceneMessage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div data-slot="setup-scene-message" className={cn(className)} {...props} />
  )
}

const ECHO_HIGHLIGHT = "afo-setup-echo"

/**
 * Lights up the words the person is writing wherever the product shows them, without
 * the product knowing. A browser with no Highlight API shows them unlit.
 */
function SetupSceneEcho({
  words,
  children,
}: {
  words: string | null
  children: React.ReactNode
}) {
  const root = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const element = root.current
    const highlights =
      typeof CSS === "undefined" || typeof Highlight === "undefined"
        ? undefined
        : CSS.highlights
    if (!element || !highlights || !words) return

    const light = () => {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      const ranges: Range[] = []
      while (walker.nextNode()) {
        // The whole text or nothing: a name inside a sentence is not an echo of it.
        if (walker.currentNode.nodeValue?.trim() !== words) continue
        const range = document.createRange()
        range.selectNodeContents(walker.currentNode)
        ranges.push(range)
      }
      highlights.set(ECHO_HIGHLIGHT, new Highlight(...ranges))
    }

    light()
    const observer = new MutationObserver(light)
    observer.observe(element, {
      characterData: true,
      childList: true,
      subtree: true,
    })
    return () => {
      observer.disconnect()
      highlights.delete(ECHO_HIGHLIGHT)
    }
  }, [words])

  return (
    <div ref={root} data-slot="setup-scene-echo" className="contents">
      {children}
    </div>
  )
}

export {
  SetupScene,
  SetupSceneActions,
  SetupSceneAsk,
  SetupSceneBody,
  SetupSceneEcho,
  SetupSceneFrame,
  SetupSceneLead,
  SetupSceneMessage,
  SetupSceneStep,
  SetupSceneSubmit,
  SetupSceneTitle,
  SetupSceneTop,
  SetupSceneWindow,
}
export type { SetupSceneProps, SetupSceneView }
