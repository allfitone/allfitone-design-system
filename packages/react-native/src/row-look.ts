/**
 * The rules of a `ContentRow` that do not need React Native, so they can be asserted.
 *
 * **A row that cannot open anything never pretends it can.** Without `onPress` the row
 * only reports, and a chevron or an inner action would promise a place it does not
 * lead to, so both resolve to nothing. A badge still says its word, and a choice, a
 * button or a switch keeps its place: each is its own target with its own name.
 *
 * The figure before the chevron is small by default: it is a fact about the row, and
 * at the poster's larger sizes it outweighed the row's own name.
 *
 * **A switch at the end makes the row the switch.** It is pressed anywhere on the row,
 * read with the switch's role and state, and kept whether or not the row has `onPress`.
 * A row whose switch cannot move is quieted, track and all.
 *
 * **The unread word joins the row's name.** The dot beside the name is colour and shape
 * only, so the word the caller passes («Sin leer») is read with the name, whether the
 * name is the row's own or the caller's `accessibilityLabel`.
 */

export type RowTrailingInput =
  | {
      readonly kind: "chevron";
      readonly tone?: "muted" | "accent";
      readonly glyph?: "next" | "forward";
    }
  | {
      readonly kind: "action";
      readonly icon: string;
      readonly accessibilityLabel: string;
      readonly onPress: () => void;
    }
  | {
      readonly kind: "badge";
      readonly label: string;
      readonly tone?: string;
      readonly variant?: "solid" | "quiet" | "tonal" | "outline";
      readonly uppercase?: boolean;
      readonly dot?: boolean;
    }
  | {
      readonly kind: "choice";
      readonly items: readonly unknown[];
      readonly value: string;
      readonly onChange: (value: never) => void;
      readonly accessibilityLabel: string;
    }
  | {
      readonly kind: "button";
      readonly label: string;
      readonly onPress: () => void;
      readonly accessibilityLabel?: string;
      readonly variant?: RowButtonVariant;
    }
  | {
      readonly kind: "switch";
      readonly value: boolean;
      readonly onChange: (value: boolean) => void;
      readonly disabled?: boolean;
    }
  | { readonly kind: "date"; readonly weekday: string; readonly day: string }
  | { readonly kind: "none" };

/**
 * `quietDanger` is the red word that removes («Quitar»); `secondary` the neutral pill
 * that opens what the row reports («Ver», «Decidir»).
 */
export type RowButtonVariant = "quietDanger" | "secondary";

export function rowButtonVariant(variant: RowButtonVariant | undefined): RowButtonVariant {
  return variant ?? "quietDanger";
}

export function resolveRowTrailing<T extends RowTrailingInput>(
  pressable: boolean,
  trailing: T | undefined
):
  | T
  | {
      readonly kind: "chevron";
      readonly tone?: "muted" | "accent";
      readonly glyph?: "next" | "forward";
    }
  | { readonly kind: "none" } {
  if (trailing === undefined)
    return pressable ? { kind: "chevron" } : { kind: "none" };
  if (
    !pressable &&
    (trailing.kind === "chevron" || trailing.kind === "action")
  ) {
    return { kind: "none" };
  }
  return trailing;
}

export type RowValueSize = "sm" | "md" | "lg";

export function rowValueSize(size: RowValueSize | undefined): RowValueSize {
  return size ?? "sm";
}

/** `accent` is the default; `quiet` the grey ink on the muted tile; any tone tints. */
export function rowGlyphPaint(
  iconTone: string | undefined
): "accent" | "quiet" | "tone" {
  if (iconTone === undefined) return "accent";
  return iconTone === "quiet" ? "quiet" : "tone";
}

/** A control at the end takes the width a name needs, so its row lets the words wrap. */
export function rowTextLines(kind: RowTrailingInput["kind"]): 1 | 2 {
  return kind === "choice" || kind === "button" || kind === "badge" || kind === "switch"
    ? 2
    : 1;
}

/**
 * What the row itself is to a screen reader and a finger: the switch when it ends in
 * one, a button when it opens something, and otherwise text that only reports.
 */
export function rowTarget(
  pressable: boolean,
  kind: RowTrailingInput["kind"]
): "switch" | "button" | "none" {
  if (kind === "switch") return "switch";
  return pressable ? "button" : "none";
}

/** The row's accessible name, with the unread word after it when the row is unread. */
export function rowAccessibleName({
  name,
  accessibilityLabel,
  unread,
}: {
  readonly name: string;
  readonly accessibilityLabel?: string | undefined;
  readonly unread?: string | undefined;
}): string {
  return [accessibilityLabel ?? name, unread].filter(Boolean).join(", ");
}

/** A row whose switch cannot move is drawn at half strength, as its track is. */
export function rowOpacity({
  target,
  disabled = false,
}: {
  readonly target: "switch" | "button" | "none";
  readonly disabled?: boolean | undefined;
}): 1 | 0.5 {
  return target === "switch" && disabled ? 0.5 : 1;
}

/** The side of the unread dot beside a row's name. */
export const ROW_UNREAD_DOT = 8;

/** Drawn between a note's segments; punctuation, so it belongs to no language. */
export const ROW_NOTE_SEPARATOR = " · ";

/**
 * `accent` is a fact linking two things, `quiet` its absence or a time, and `warning`
 * something with a deadline («Vence en 29 días»): the word says it, the colour repeats it.
 */
export type RowNoteTone = "accent" | "quiet" | "warning";

export interface RowNoteSegment {
  readonly text: string;
  /** Default the row's `noteTone`. */
  readonly tone?: RowNoteTone;
}

/**
 * A note is one phrase or several segments on one line, «Ayer · Vence en 29 días», each
 * in its own tone. Empty segments are dropped so no separator stands alone.
 */
export function rowNoteSegments(
  note: string | readonly RowNoteSegment[] | undefined,
  tone: RowNoteTone = "accent"
): readonly { readonly text: string; readonly tone: RowNoteTone }[] {
  if (note === undefined) return [];
  const parts = typeof note === "string" ? [{ text: note }] : note;
  return parts
    .filter((part) => part.text.trim() !== "")
    .map((part) => ({ text: part.text, tone: part.tone ?? tone }));
}

/** The note as a screen reader says it: the segments in order, a pause between them. */
export function rowNoteSpoken(
  segments: readonly { readonly text: string }[]
): string | undefined {
  return segments.length === 0 ? undefined : segments.map((part) => part.text).join(", ");
}

/** The name gives way before the tag beside it, so a tag such as «Sigue esta» is never cut. */
export function rowTitleShrink(): { readonly name: 1; readonly tag: 0 } {
  return { name: 1, tag: 0 };
}

export type RowSize = "md" | "sm";
export type RowTone = "surface" | "plain" | "outlined";

/**
 * A small row sets its name a step down and its picture at 40, as a list of many does.
 * A row that leads with a glyph or a picture also sets its name a step down: the leading
 * thing already carries the row, and the name must stay under the section's title.
 */
export function rowDensity({
  size = "md",
  hasIcon = false,
  hasPreview = false,
}: {
  readonly size?: RowSize | undefined;
  readonly hasIcon?: boolean | undefined;
  readonly hasPreview?: boolean | undefined;
}): { readonly name: "md" | "sm"; readonly preview: 56 | 40 } {
  return size === "sm"
    ? { name: "sm", preview: 40 }
    : { name: hasIcon || hasPreview ? "sm" : "md", preview: 56 };
}

/** An outlined row is a link to somewhere else, so its name has the body's weight. */
export function rowNameRole(tone: RowTone): "body" | "control" {
  return tone === "outlined" ? "body" : "control";
}

/** The accent poster is the default figure; plain data is for an amount among others. */
export function rowValuePaint({
  tone = "accent",
  face = "poster",
}: {
  readonly tone?: "accent" | "primary" | "muted" | undefined;
  readonly face?: "poster" | "data" | undefined;
}): { readonly role: "poster" | "data"; readonly ink: "accent" | "primary" | "muted" } {
  return { role: face, ink: tone };
}

/** Inside a group the group owns the surface; alone, an outlined row is a bordered box. */
export function rowFrame({
  tone,
  grouped = false,
}: {
  readonly tone: RowTone;
  readonly grouped?: boolean | undefined;
}): {
  readonly ground: "surface" | "none";
  readonly edge: boolean;
  readonly radius: "card" | "field" | "none";
} {
  if (grouped) return { ground: "none", edge: false, radius: "none" };
  if (tone === "outlined") return { ground: "none", edge: true, radius: "field" };
  return { ground: tone === "surface" ? "surface" : "none", edge: false, radius: "card" };
}
