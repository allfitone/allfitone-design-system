/**
 * The large glyph that heads a screen with nothing else to show yet.
 *
 * «Estás al día» and «¿Te avisamos en el teléfono?» each open on one mark — the bell —
 * set in a tinted, rounded tile above their title. Drawn by hand on every screen that
 * needs one, the tile came out at a different size, corner and tint each time; this is
 * the one.
 *
 * **The tint is the accent's tonal ground and edge**, the same pair `Note` uses for its
 * tile, so the mark reads as Allfit's quiet accent rather than as a second signal: the
 * screen's one emphasis stays with its action. The glyph is in the accent.
 *
 * **It is decorative, always.** The title beside it says what the screen is; a screen
 * reader that announced «campana» first would say nothing the title does not.
 *
 * `Empty` puts the mark over a title and a phrase, for a screen whose list is empty.
 */

import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { heroMarkLook } from "./hero-mark-look.js";
import { FoundationIcon, type IconName } from "./icons.js";
import { useTheme } from "./theme.js";

export { heroMarkLook, type HeroMarkLook } from "./hero-mark-look.js";

export type HeroMarkProps = {
  /** The glyph in the tile: `notification` for the bell. */
  readonly icon: IconName;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
};

export function HeroMark({ icon, testID, style }: HeroMarkProps) {
  const theme = useTheme();
  const look = heroMarkLook();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      testID={testID}
      style={[
        styles.tile,
        {
          width: look.side,
          height: look.side,
          borderRadius: look.radius,
          backgroundColor: theme.color.accent.tonal,
          borderColor: theme.color.accent.tonalBorder,
        },
        style,
      ]}
    >
      <FoundationIcon
        name={icon}
        customSize={look.glyph}
        color={theme.color.icon.accent}
        decorative
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    borderWidth: 1,
  },
});
