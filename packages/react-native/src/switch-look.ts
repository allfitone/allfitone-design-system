/**
 * The rules of a switch's track and of a `SwitchTable` cell, kept apart from the drawing
 * so they can be asserted outside Metro.
 *
 * **Three ways a switch can refuse a change, and each reads differently.** `disabled` is a
 * channel that cannot be used — push without the phone's permission — so the track goes
 * quiet whatever its value. `locked` is a setting that stays on — security notices — so
 * the track keeps the accent, dimmed, and the thumb stays at the end. A whole column can
 * be disabled, and a channel the phone cannot use is unavailable even for a locked row:
 * drawing it on would promise a notice that never arrives.
 *
 * **Each cell is named by its row and its column**, «Permisos, Correo», because nine
 * switches all called «Push» or «Correo» tell a screen reader nothing.
 */

/** The track's drawing: the accent when on, the field's ground when off. */
export type SwitchPaint = "on" | "off" | "locked" | "disabled";

export function switchPaint({
  value,
  disabled = false,
  locked = false,
}: {
  readonly value: boolean;
  readonly disabled?: boolean | undefined;
  readonly locked?: boolean | undefined;
}): SwitchPaint {
  if (disabled) return "disabled";
  if (locked) return "locked";
  return value ? "on" : "off";
}

/** How a painted track is inked and how much it is quieted. */
export function switchTrackLook(paint: SwitchPaint): {
  readonly track: "accent" | "field";
  readonly thumb: "onAccent" | "muted";
  readonly opacity: 1 | 0.5;
} {
  if (paint === "on") return { track: "accent", thumb: "onAccent", opacity: 1 };
  if (paint === "locked") return { track: "accent", thumb: "onAccent", opacity: 0.5 };
  return { track: "field", thumb: "muted", opacity: paint === "disabled" ? 0.5 : 1 };
}

export interface SwitchCellInput {
  readonly value: boolean;
  /** The setting cannot be changed here, such as push without the phone's permission. */
  readonly disabled?: boolean;
  /** The setting stays on and cannot be turned off, such as security notices. */
  readonly locked?: boolean;
}

export interface SwitchCellState {
  /** What the switch reports and where its thumb sits. */
  readonly checked: boolean;
  /** Whether a press changes anything; false is announced as disabled. */
  readonly interactive: boolean;
  readonly paint: SwitchPaint;
}

/** A locked cell is on whatever value it was handed; a disabled one keeps its value. */
export function switchCellState(
  cell: SwitchCellInput,
  columnDisabled = false
): SwitchCellState {
  const disabled = columnDisabled || cell.disabled === true;
  const locked = !disabled && cell.locked === true;
  const checked = locked ? true : cell.value;
  return {
    checked,
    interactive: !disabled && !locked,
    paint: switchPaint({ value: checked, disabled, locked }),
  };
}

/**
 * A column's width, which is also its cell's target: wider than the 46 track so labels
 * such as «Correo» fit over it, and never under the 48 dp Android asks for.
 */
export const SWITCH_COLUMN_WIDTH = 60;
/** A cell's height as a target, the larger of the iOS 44 pt and Android 48 dp. */
export const SWITCH_CELL_HEIGHT = 48;

/** The accessible name of one cell: its row, then its column. */
export function switchCellName(rowLabel: string, columnLabel: string): string {
  return `${rowLabel}, ${columnLabel}`;
}
