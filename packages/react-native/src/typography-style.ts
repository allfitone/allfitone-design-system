/**
 * Pure resolution of a typographic role into React Native style values.
 *
 * Separated from the component so it can be imported and asserted outside a
 * React Native runtime. The two conversions below are silent-failure territory:
 * a ratio passed through unconverted still renders text, just at the wrong size,
 * and nothing in the build would catch it.
 *
 * - `lineHeight` is a unitless ratio in the tokens; React Native wants absolute.
 * - `letterSpacing` is an `em` ratio in the tokens; React Native wants absolute.
 * - `data` promises tabular figures and nothing was setting them.
 * - an italic role leans past its box, and React Native clips what passes it.
 * - so does the tail of a «g» under a line shorter than its face.
 */

import type { TextStyle } from "react-native";

import { getNativeFontFamily, type TypographyRoleName } from "./font-family.js";
import { resolveNativeLetterSpacing, typography, typographyRole } from "./tokens.js";

export type TextSizeName = keyof typeof typography.size;

/** How far an italic face leans past its advance, as a share of the font size. */
const ITALIC_OVERHANG = 0.12;

/**
 * The condensed face, as shares of the font size: what its own line takes above and below
 * the baseline, and how far under it the deepest letter reaches. Read from the font files.
 */
const CONDENSED_FACE = { ascent: 1, descent: 0.2, deepestTail: 0.21 } as const;

/** How much of a «g» falls under a line this tall, as a share of the font size. */
function tailUnderLine(lineHeight: number): number {
  const { ascent, descent, deepestTail } = CONDENSED_FACE;
  // A line shorter than the face loses half the difference at each end.
  const roomUnderBaseline = descent - (ascent + descent - lineHeight) / 2;
  return Math.max(0, deepestTail - roomUnderBaseline);
}

/**
 * Up to a whole pixel of the phone. Android clips a text at the foot of its line, and not
 * of its padding, unless its line and its paddings add up to its height exactly.
 */
function toWholePixels(points: number, pixelRatio: number): number {
  return Math.ceil(points * pixelRatio) / pixelRatio;
}

/**
 * `tracking` opens a role's letter spacing for one use, as an `em` ratio that
 * replaces the token's. Left out, the role keeps its own: every product sees the
 * same type unless one of them asks, at the call site, for something else.
 */
export interface TextStyleOptions {
  readonly tracking?: number | undefined;
  /** The person's text size, 1 when left out: it grows the letters but not a padding. */
  readonly fontScale?: number | undefined;
  /** Pixels per point of the phone, 1 when left out. */
  readonly pixelRatio?: number | undefined;
}

export function resolveTextStyle(
  role: TypographyRoleName,
  size: TextSizeName,
  options: TextStyleOptions = {},
): TextStyle {
  const { fontScale = 1, pixelRatio = 1 } = options;
  const definition = typographyRole[role];
  const fontSize = typography.size[size];
  const lineHeight = fontSize * typography.lineHeight[definition.lineHeight];
  const tail =
    definition.family === "display"
      ? toWholePixels(
          Math.ceil(
            fontSize * tailUnderLine(typography.lineHeight[definition.lineHeight]) * fontScale,
          ),
          pixelRatio,
        )
      : 0;

  return {
    fontFamily: getNativeFontFamily(role),
    fontSize,
    lineHeight,
    // The `data` role exists for metrics, timers and KPIs, and its token says it renders
    // with tabular figures. Nothing was asking for them, so a running clock reflowed on
    // every tick — `00:09` to `00:10` is two glyphs of different width in proportional
    // figures, and the whole row shifts under the eye that is reading it.
    ...(role === "data" ? { fontVariant: ["tabular-nums" as const] } : {}),
    letterSpacing:
      options.tracking === undefined
        ? resolveNativeLetterSpacing(fontSize, definition.letterSpacing)
        : fontSize * options.tracking,
    // The heading role leads tighter than its own em box, 0.9, which is what gives
    // stacked headings their density. Display leads at its em box: at 0.82 the
    // «¿» and the accents of capitals touched the next line. On the web an
    // ascender simply overflows the line box and still paints. React Native crops
    // the glyph to the line box instead, so the tops of capitals are cut off.
    //
    // Padding the deficit gives the first ascender room without loosening the
    // spacing between lines, so the intended rhythm survives.
    paddingTop: toWholePixels(Math.max(0, Math.ceil(fontSize - lineHeight)), pixelRatio),
    // The same crop at the foot took the tail of a «g»: «71,0 kg» read «71,0 kq». The
    // margin takes the room back, so a screen laid out before this one does not move.
    ...(tail > 0 ? { paddingBottom: tail, marginBottom: -tail } : {}),
    // A leaning face overhangs its own advance and React Native clips the overhang,
    // so the last figure loses its edge. The lean is padded back on the right.
    ...("style" in definition && definition.style === "italic"
      ? { paddingRight: Math.ceil(fontSize * ITALIC_OVERHANG) }
      : {}),
  };
}
