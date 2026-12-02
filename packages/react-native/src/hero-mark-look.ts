/**
 * The measures of a `HeroMark` and of the `Empty` block around it, kept apart from the
 * drawing so they can be asserted outside Metro.
 *
 * **Every measure is a token.** The tile is the spacing step of 80, its corner the
 * `3xl` radius and its glyph the `xl` icon, so the mark scales with the scale rather
 * than with whichever screen drew it first. At 80 the mark leads a screen without
 * outweighing the title under it, and the 32 glyph keeps the icon's stroke legible.
 *
 * **`Empty` stacks mark, title and phrase on one axis**, centred, with the larger gap
 * under the mark — it is a picture, and the title and phrase belong together.
 */

import { iconSize } from "@allfitone/icons";
import { radius, spacing } from "@allfitone/tokens";

export interface HeroMarkLook {
  readonly side: number;
  readonly radius: number;
  readonly glyph: number;
}

export function heroMarkLook(): HeroMarkLook {
  return { side: spacing[20], radius: radius["3xl"], glyph: iconSize.xl };
}

export interface EmptyLook {
  /** Between the mark and the title. */
  readonly markGap: number;
  /** Between the title and the phrase. */
  readonly textGap: number;
  /** Between the phrase and an action the caller adds. */
  readonly actionGap: number;
}

export function emptyLook(): EmptyLook {
  return { markGap: spacing[5], textGap: spacing[2], actionGap: spacing[6] };
}
