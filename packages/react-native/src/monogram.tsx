/**
 * A letter standing in for something that has no picture.
 *
 * A routine somebody wrote has a name and nothing else — no artwork, no icon that
 * means «Empuje» rather than «Pierna». In a week of seven cells there is no room for
 * a name anyway, so the first letter does the work a thumbnail would do elsewhere:
 * it makes two rows tellable apart at a glance, and it makes the same routine
 * recognisable in the grid and in the list below it.
 *
 * **It is not a photograph and not a `Badge`.** It borrows an avatar's circle, and with
 * `letters={2}` it stands for a person the way an avatar without a picture does: «Laura
 * Gómez» is «LG», the coach who proposes a correction. Nothing here ever has a
 * photograph. A badge states a fact in words. This is a mark: it carries no meaning of
 * its own, only identity, and its whole job is to be the same mark every time for the
 * same name — which is why the letters are always derived from the name, never passed.
 *
 * **The tone is identity, never status.** `DT-009` keeps colour for what colour says,
 * and «which of these is which» is exactly what the palette's identity tones are for.
 * Like `Badge`, it takes a tone and never a colour. `variant="solid"` fills the disc
 * with that tone, for the one person a screen is about; `size="lg"` sets that person
 * beside a two-line heading. The rules live in `monogram-look.ts`.
 */

import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { badgeToneColor, type BadgeTone } from "./badge.js";
import {
  initialsOf,
  monogramLook,
  type MonogramLetters,
  type MonogramSize,
  type MonogramVariant,
} from "./monogram-look.js";
import { Text } from "./text.js";
import { useTheme } from "./theme.js";

export {
  initialsOf,
  markOf,
  monogramLook,
  type MonogramLetters,
  type MonogramLook,
  type MonogramSize,
  type MonogramVariant,
} from "./monogram-look.js";

export type MonogramProps = {
  /** The whole name. The mark is derived from it so two callers cannot disagree. */
  readonly name: string;
  /** `2` for a person's initials, «LG»: first and last word. Default `1`. */
  readonly letters?: MonogramLetters;
  readonly tone?: BadgeTone;
  /** `solid` fills the disc with the tone. Default `tonal`. */
  readonly variant?: MonogramVariant;
  readonly size?: MonogramSize;
  readonly style?: StyleProp<ViewStyle>;
};

export function Monogram({
  name,
  letters = 1,
  tone = "accent",
  variant,
  size,
  style,
}: MonogramProps) {
  const theme = useTheme();
  const look = monogramLook({ size, variant });
  const color = badgeToneColor(theme, tone);

  return (
    <View
      // Decorative on purpose: the name it stands for is always drawn or announced
      // beside it, and a screen reader spelling out «E» adds a letter to read and
      // nothing to understand.
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.box,
        {
          width: look.side,
          height: look.side,
          borderRadius: look.side / 2,
          borderColor: color,
          // Tonal by default: seven solid blocks in a row of days would not read as one week.
          backgroundColor: look.fill === "tone" ? color : theme.color.accent.tonal,
        },
        style,
      ]}
    >
      <Text
        role="control"
        size={look.textSize}
        style={{ color: look.ink === "onStatus" ? theme.color.status.onStatus : color }}
      >
        {initialsOf(name, letters)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", justifyContent: "center", borderWidth: 1 },
});
