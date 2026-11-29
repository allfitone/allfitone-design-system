import type { CubicBezier, ShadowLayer } from "@allfitone/react/tokens";

/**
 * Mirrors the naming rule of `createCssVariables` in `@allfitone/tokens`, so
 * the reference prints the exact custom property a product would write. The
 * end-to-end suite resolves every printed name against the live stylesheet.
 */
const kebab = (value: string) =>
  value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/\./g, "-").toLowerCase();

export function cssVariable(...path: Array<string | number>) {
  return `--afo-${path.map((part) => kebab(String(part))).join("-")}`;
}

/** `surfaceSubtle` → `Surface subtle`. */
export function tokenLabel(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .replace(/^./, (character) => character.toUpperCase());
}

export function shadowValue(layers: readonly ShadowLayer[]) {
  return layers.length === 0
    ? "none"
    : layers
        .map(({ x, y, blur, spread, color }) => `${x}px ${y}px ${blur}px ${spread}px ${color}`)
        .join(", ");
}

export function easingValue(curve: Readonly<CubicBezier> | readonly number[]) {
  return `cubic-bezier(${curve.join(", ")})`;
}
