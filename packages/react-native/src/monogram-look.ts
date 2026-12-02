/**
 * What a `Monogram` shows and how it is drawn, kept apart from the drawing so it can be
 * asserted outside Metro.
 *
 * **One letter or two, always derived from the name.** A routine is told apart by its
 * first letter. A person is told apart by her initials — «Laura Gómez» is «LG» — so
 * `letters={2}` takes the first letter of the first word and of the last. A name of one
 * word keeps one letter rather than inventing a second from inside the word.
 *
 * **`tonal` is the quiet mark, `solid` the person.** Tonal keeps the tonal ground with
 * the tone on the edge and the letter, as seven routines in a week need. Solid fills the
 * disc with the tone and writes on it in the status ink, the way a `Badge` does, for the
 * one person a screen is about. `lg` is that person's size beside a two-line heading.
 */

export type MonogramSize = "sm" | "md" | "lg";
export type MonogramVariant = "tonal" | "solid";
export type MonogramLetters = 1 | 2;

export interface MonogramLook {
  /** The disc's side; its radius is half of it. */
  readonly side: number;
  /** The `control` step the letters are set in. */
  readonly textSize: "xs" | "sm";
  readonly fill: "tonal" | "tone";
  readonly ink: "tone" | "onStatus";
}

const SIDE = { sm: 28, md: 36, lg: 44 } as const;

export function monogramLook({
  size = "md",
  variant = "tonal",
}: {
  readonly size?: MonogramSize | undefined;
  readonly variant?: MonogramVariant | undefined;
}): MonogramLook {
  const solid = variant === "solid";
  return {
    side: SIDE[size],
    textSize: size === "sm" ? "xs" : "sm",
    fill: solid ? "tone" : "tonal",
    ink: solid ? "onStatus" : "tone",
  };
}

/** A character that has a case, so digits and marks are never taken for a letter. */
function firstLetter(word: string): string | undefined {
  return [...word].find((character) => character.toLowerCase() !== character.toUpperCase());
}

/**
 * The first real letter, so «3 días fuerza» is not marked as a position in a list.
 * A name with no letter keeps what it starts with: an empty mark is worse than an odd one.
 */
export function markOf(name: string): string {
  const trimmed = name.trim();
  return (firstLetter(trimmed) ?? [...trimmed][0] ?? "·").toUpperCase();
}

/**
 * Up to two initials: the first letter of the first word and of the last, «Laura Gómez»
 * → «LG», «María José García» → «MG». Words without a letter are skipped.
 */
export function initialsOf(name: string, letters: MonogramLetters = 2): string {
  if (letters === 1) return markOf(name);
  const found = name
    .trim()
    .split(/\s+/)
    .map(firstLetter)
    .filter((letter): letter is string => letter !== undefined);
  if (found.length < 2) return markOf(name);
  return `${found[0]}${found[found.length - 1]}`.toUpperCase();
}
