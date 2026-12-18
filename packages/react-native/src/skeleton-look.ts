/**
 * The rules of a skeleton block, kept apart from the drawing so they can be asserted
 * outside Metro.
 *
 * **A skeleton is the shape of what is coming**: blocks in the muted surface where the
 * text, the cards and the pictures will be, so the screen does not jump when they arrive.
 * The web `Skeleton` is the same block; this one also breathes.
 *
 * **It breathes rather than sweeps.** A shimmer running across needs a gradient mask on
 * every block; a slow pulse of the whole block between full and dim says «working» with
 * one value, and stands still when the phone asks for less motion.
 *
 * **It says nothing to a screen reader.** The screen that waits announces it once; a
 * dozen grey blocks each saying «loading» would be noise.
 */

import { motion, radius, semanticRadius } from "@allfitone/tokens";

/** A line of text, a card or picture, or an avatar. */
export type SkeletonShape = "line" | "block" | "circle";

/** The corners each shape takes: a line is barely rounded, a block is a card. */
export function skeletonRadius(shape: SkeletonShape): number {
  if (shape === "circle") return semanticRadius.circle;
  if (shape === "block") return semanticRadius.card;
  return radius.sm;
}

/** A circle is as wide as it is tall, whatever width was asked for. */
export function skeletonWidth<Width>(shape: SkeletonShape, width: Width, height: number): Width | number {
  return shape === "circle" ? height : width;
}

/** How the block breathes, or that it rests when motion is reduced. */
export function skeletonMotion(reduceMotion: boolean): {
  readonly animates: boolean;
  readonly rest: 1;
  readonly dim: number;
  readonly halfCycleMs: number;
} {
  return {
    animates: !reduceMotion,
    rest: 1,
    // Dim enough to be seen moving on both themes, not so dim the shape disappears.
    dim: 0.45,
    halfCycleMs: motion.duration.slowest,
  };
}
