/**
 * The rules of the assistant's mark, kept apart from the drawing so they can be
 * asserted outside Metro.
 *
 * **A dot with an open arc under it**: the person, and two hands held below. It is a
 * secondary motif, as `PulseMark` is on the web, and never stands in for a product logo.
 *
 * **A state changes the drawing, not only its colour.** At rest the arc dims; thinking
 * breaks it into dots that breathe; proposing inverts the mark on a filled disc; an alert
 * closes the arc into a ring. So a state still reads to someone who does not tell the
 * signal from the warning.
 *
 * The geometry is repeated in `@allfitone/react`. Two renderers of one circle and one arc
 * cost less than a third package to hold them.
 */

import { motion } from "@allfitone/tokens";

/** What the assistant is doing. Without one, the plain mark. */
export type AssistantMarkState = "rest" | "thinking" | "proposing" | "alert";

export const assistantMarkGeometry = {
  /** The open mark's own box: the dot's top is at 17 and the arc's foot at 51. */
  viewBox: "0 2 64 64",
  /** A closed ring is centred on its dot, six units above the open mark's centre. */
  alertViewBox: "0 -4 64 64",
  dot: { cx: 32, cy: 26, r: 9 },
  arc: "M12 28 A20 20 0 0 0 52 28",
  stroke: 6,
  ring: { cx: 32, cy: 28, r: 20 },
  disc: { cx: 32, cy: 34, r: 32 },
  /** How much of the disc the inverted mark takes, about the disc's centre. */
  proposingScale: 0.72,
  /** One dash and its gap along the arc: with round caps, a row of dots. */
  dash: [2, 12],
} as const;

export type AssistantMarkLook = {
  /** The colour the mark is inked in, by its name in the theme. */
  readonly ink: "accent" | "onPrimary" | "warning";
  /** Drawn on a filled disc of the primary action colour. */
  readonly disc: boolean;
  /** The arc closes into a ring around the dot. */
  readonly closed: boolean;
  /** The arc is broken into dots. */
  readonly dotted: boolean;
  readonly arcOpacity: number;
};

export function assistantMarkLook(state: AssistantMarkState | undefined): AssistantMarkLook {
  return {
    ink: state === "proposing" ? "onPrimary" : state === "alert" ? "warning" : "accent",
    disc: state === "proposing",
    closed: state === "alert",
    dotted: state === "thinking",
    // Dim enough to recede beside the dot, still clearly an arc on both themes.
    arcOpacity: state === "rest" ? 0.55 : 1,
  };
}

/** How the dotted arc breathes while thinking, or that it rests. */
export function assistantMarkMotion(
  state: AssistantMarkState | undefined,
  reduceMotion: boolean,
): {
  readonly animates: boolean;
  readonly rest: 1;
  readonly dim: number;
  readonly halfCycleMs: number;
} {
  return {
    animates: state === "thinking" && !reduceMotion,
    rest: 1,
    dim: 0.35,
    halfCycleMs: motion.duration.slowest,
  };
}
