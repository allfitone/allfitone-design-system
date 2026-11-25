/**
 * How much of an `IconButton` is drawn and how much is reach.
 *
 * `md` is the platform target itself; `sm` matches `Button`'s compact height and lends
 * the rest from slop. `xs` is the glyph alone — a trash can at the end of a crowded
 * row — so the row keeps its words on one line, and all of its target is slop.
 *
 * **The dot sits where the outline turns the corner.** On a drawn circle or squircle its
 * centre is the point at 45° on the corner's arc, so it reads as part of the button's
 * edge rather than a sticker beside it; on a bare glyph it sits on the glyph's corner.
 * Its ring is the canvas, which cuts it off from whatever it overlaps.
 */

export type IconButtonSize = "md" | "sm" | "xs";

const GLYPH = 16;
const COMPACT = 36;

export function iconButtonBox(
  size: IconButtonSize,
  touchTarget: number
): { readonly box: number; readonly reach: number } {
  if (size === "md") return { box: touchTarget, reach: 0 };
  // Android's 48 is the larger of the two targets, so both platforms are covered.
  const box = size === "sm" ? COMPACT : GLYPH;
  return { box, reach: Math.max(4, Math.ceil((Math.max(touchTarget, 48) - box) / 2)) };
}

/** The dot's own side and the canvas ring drawn around it. */
export const ICON_BUTTON_DOT = 8;
export const ICON_BUTTON_DOT_RING = 2;

/**
 * Where the dot is laid, from the button's top and right edges. `radius` is the drawn
 * corner's; a bare glyph has none, so the dot takes the glyph's corner. When the button
 * clips what it paints (the gradient), the dot is kept inside it.
 */
export function iconButtonDot({
  box,
  radius,
  glyph,
  bare,
  clipped = false,
}: {
  readonly box: number;
  readonly radius: number;
  readonly glyph: number;
  readonly bare: boolean;
  readonly clipped?: boolean | undefined;
}): { readonly side: number; readonly top: number; readonly right: number } {
  const side = ICON_BUTTON_DOT + ICON_BUTTON_DOT_RING * 2;
  const centre = bare
    ? (box - glyph) / 2
    : Math.min(radius, box / 2) * (1 - Math.SQRT1_2);
  const edge = Math.round((centre - side / 2) * 10) / 10;
  const inset = clipped ? Math.max(0, edge) : edge;
  return { side, top: inset, right: inset };
}
