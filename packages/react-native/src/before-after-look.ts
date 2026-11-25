/**
 * The rules of a `BeforeAfter`, kept apart from the drawing so they can be asserted
 * outside Metro.
 *
 * **Side by side until the text is too large to share a line.** Two tiles of half a
 * phone each hold «100 kg × 6» at the default size; past `BEFORE_AFTER_STACK_SCALE` the
 * system's text scale would crowd them, so they stack and the arrow turns to point down.
 *
 * **One reading, built from the caller's own words.** The pair is read as one element,
 * «<before label>: <before value>. <after label>: <after value>», so the component adds
 * punctuation and never a word of its own.
 */

export interface BeforeAfterSide {
  /** What this side is, drawn small over the value: «Lo que registraste». */
  readonly label: string;
  /** The figure, in the poster face: «100 kg × 6». */
  readonly value: string;
}

/** The text scale from which the tiles stack, so neither label nor value is squeezed. */
export const BEFORE_AFTER_STACK_SCALE = 1.3;

export function beforeAfterLayout(fontScale: number): {
  readonly direction: "row" | "column";
  /** Degrees the forward arrow turns: 0 across, 90 down. */
  readonly arrowTurn: 0 | 90;
} {
  return fontScale >= BEFORE_AFTER_STACK_SCALE
    ? { direction: "column", arrowTurn: 90 }
    : { direction: "row", arrowTurn: 0 };
}

export function beforeAfterReading(before: BeforeAfterSide, after: BeforeAfterSide): string {
  return `${before.label}: ${before.value}. ${after.label}: ${after.value}`;
}
