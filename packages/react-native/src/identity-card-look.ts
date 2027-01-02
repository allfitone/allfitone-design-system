/**
 * How an `IdentityCard` sets a person's name, kept apart from the drawing so it can be
 * asserted outside Metro.
 *
 * **One line while it stays large; otherwise the surname takes the second.** «Ana
 * Álvarez» fits at 46. «María José García Márquez» on one line would be small print, so
 * it breaks between the given and the family name, where a reader expects it, and never
 * in the middle of either.
 *
 * The size is worked out from the widths of the face rather than asked of the phone:
 * `adjustsFontSizeToFit` can shrink a line but cannot decide to break it, and it answers
 * after the first frame.
 */

/** A bank card's proportion, and the room inside it. */
export const identityCardShape = {
  ratio: 1.586,
  radius: 26,
  padding: 22,
  edge: 1,
} as const;

export const identityNameTracking = -0.01;

/** One line never goes under this; below it the surname takes a second line. */
const ONE_LINE = { max: 46, min: 38 } as const;
/** A name this long in one word wraps rather than turning into small print. */
const TWO_LINES = { max: 42, min: 22 } as const;

/** Advance widths of Barlow Condensed SemiBold in thousandths of an em, from the font file. */
const ADVANCES: readonly (readonly [number, string])[] = [
  [152, "'"],
  [165, "’"],
  [200, " "],
  [211, "."],
  [215, "·"],
  [224, "I"],
  [325, "-"],
  [406, "Z"],
  [415, "FL"],
  [434, "S"],
  [435, "E"],
  [443, "J"],
  [452, "T"],
  [455, "Q"],
  [456, "AY"],
  [457, "CP"],
  [460, "X"],
  [461, "R"],
  [462, "BG"],
  [467, "O"],
  [471, "V"],
  [472, "D"],
  [477, "HK"],
  [478, "U"],
  [507, "N"],
  [538, "M"],
  [597, "Ø"],
  [665, "W"],
  [690, "Œ"],
  [735, "Æ"],
];

const advanceOf = new Map(
  ADVANCES.flatMap(([width, letters]) => [...letters].map((letter) => [letter, width] as const)),
);

/** A letter the face lacks comes from the phone's own, which is wider than this one. */
const UNKNOWN_ADVANCE = 760;

/** How wide a text is in capitals, in ems. An accent takes no width of its own. */
export function identityNameEms(text: string): number {
  const letters = [...text.toUpperCase().normalize("NFD").replace(/\p{Mark}/gu, "")];
  return letters.reduce(
    (sum, letter) =>
      sum + (advanceOf.get(letter) ?? UNKNOWN_ADVANCE) / 1000 + identityNameTracking,
    0,
  );
}

export interface IdentityNameLayout {
  readonly lines: readonly string[];
  readonly size: number;
}

export function identityNameLayout({
  givenName,
  familyName,
  width,
  fontScale = 1,
}: {
  readonly givenName: string;
  readonly familyName: string;
  /** The room the name has, in points. */
  readonly width: number;
  /** The person's text size: the phone multiplies the size by it, so the room shrinks. */
  readonly fontScale?: number | undefined;
}): IdentityNameLayout {
  const parts = [givenName.trim(), familyName.trim()].filter((part) => part !== "");
  const room = width / fontScale;
  const fit = (text: string) => Math.floor(room / Math.max(identityNameEms(text), 0.001));

  const whole = parts.join(" ");
  const one = fit(whole);
  if (one >= ONE_LINE.min || parts.length < 2) {
    return { lines: [whole], size: Math.max(TWO_LINES.min, Math.min(ONE_LINE.max, one)) };
  }
  const two = Math.min(...parts.map(fit));
  return { lines: parts, size: Math.max(TWO_LINES.min, Math.min(TWO_LINES.max, two)) };
}
