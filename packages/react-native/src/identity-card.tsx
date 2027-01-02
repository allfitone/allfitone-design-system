/**
 * Who a person is, on the one object she carries between products.
 *
 * It says her name and what the product calls this, and nothing else. **No picture, no
 * figures and no chart**: what she has done is on the screen around it, and a card that
 * carries both is read as neither. The mark is the only accent on it.
 *
 * The material is ink with one lit corner and a hairline of light, and it stays dark on
 * either theme: an object does not change colour with the room.
 *
 * It keeps a bank card's proportion and grows past it when the person's text size asks
 * for more room, so nothing on it is ever cut.
 *
 * **The card holds no words of its own**, and a screen reader meets it as one thing:
 * `accessibilityLabel` is required because «Fitness ID», a handle, a name and a line read
 * one by one are four fragments and not a person.
 */

import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Pressable,
  Text as RNText,
  StyleSheet,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { BrandLogo } from "./brand.js";
import { getNativeFontFamily } from "./font-family.js";
import { resolveGradientEndpoints } from "./gradient-geometry.js";
import {
  identityCardShape,
  identityNameLayout,
  identityNameTracking,
} from "./identity-card-look.js";
import { FoundationIcon } from "./icons.js";
import { Text } from "./text.js";
import { ThemeProvider, useTheme } from "./theme.js";
import { semanticGradient, transparent, withAlpha } from "./tokens.js";

export {
  identityNameLayout,
  type IdentityNameLayout,
} from "./identity-card-look.js";

export type IdentityCardProps = {
  /** What the product calls this, beside the mark: «Fitness ID». */
  readonly label: string;
  readonly givenName: string;
  readonly familyName: string;
  /** The one thing at the other end of the top line: her handle. */
  readonly trailing?: string | undefined;
  /** One line under the name: «Founding Member 037», «Empieza hoy». */
  readonly line?: string | undefined;
  /** When it opens something, which also draws the chevron. */
  readonly onPress?: (() => void) | undefined;
  /** The whole card as a sentence: «Fitness ID de Ana Álvarez, Founding Member 037». */
  readonly accessibilityLabel: string;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
};

/** A screen's gutters, only to draw the first frame before the card knows its own width. */
const FIRST_GUTTERS = 40;

const surface = ramp(semanticGradient.identity);
const edge = ramp(semanticGradient.identityEdge);

export function IdentityCard(props: IdentityCardProps) {
  return (
    <ThemeProvider theme="dark">
      <Card {...props} />
    </ThemeProvider>
  );
}

function Card({
  label,
  givenName,
  familyName,
  trailing,
  line,
  onPress,
  accessibilityLabel,
  testID,
  style,
}: IdentityCardProps) {
  const theme = useTheme();
  const window = useWindowDimensions();
  const [measured, setMeasured] = useState<number | undefined>(undefined);
  const width = measured ?? window.width - FIRST_GUTTERS;
  const inside = width - 2 * (identityCardShape.padding + identityCardShape.edge);
  const name = identityNameLayout({
    givenName,
    familyName,
    width: inside,
    fontScale: window.fontScale,
  });

  const face = (
    <LinearGradient {...edge} style={styles.edge}>
      <View style={styles.face}>
        <LinearGradient {...surface} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={[
            withAlpha(theme.color.icon.accent, 0.2),
            transparent(theme.color.icon.accent),
          ]}
          start={{ x: 1, y: 0 }}
          end={{ x: 0.35, y: 0.75 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.proportion} />
        <View style={styles.body}>
          <View style={styles.top}>
            <View style={styles.mark}>
              <BrandLogo height={18} decorative />
              <Text role="label" size="sm" tracking={0}>
                {label}
              </Text>
            </View>
            {trailing ? (
              <Text role="label" size="sm" tracking={0} color="secondary" style={styles.shrink}>
                {trailing}
              </Text>
            ) : null}
          </View>

          <View style={styles.foot}>
            <View style={styles.who}>
              <RNText
                style={{
                  color: theme.color.text.primary,
                  fontFamily: getNativeFontFamily("heading"),
                  fontSize: name.size,
                  // The whole em: shorter, and the phone crops the accents of capitals.
                  lineHeight: name.size,
                  letterSpacing: name.size * identityNameTracking,
                  textTransform: "uppercase",
                }}
              >
                {name.lines.join("\n")}
              </RNText>
              {line ? (
                <Text role="label" size="sm" tracking={0} color="secondary">
                  {line}
                </Text>
              ) : null}
            </View>
            {onPress ? (
              <FoundationIcon
                name="next"
                size="sm"
                color={theme.color.icon.secondary}
                decorative
              />
            ) : null}
          </View>
        </View>
      </View>
    </LinearGradient>
  );

  const shared = {
    testID,
    accessible: true,
    accessibilityLabel,
    onLayout: (event: { nativeEvent: { layout: { width: number } } }) =>
      setMeasured(event.nativeEvent.layout.width),
  };

  return onPress ? (
    <Pressable
      {...shared}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [pressed ? styles.pressed : null, style]}
    >
      {face}
    </Pressable>
  ) : (
    <View {...shared} style={style}>
      {face}
    </View>
  );
}

/** A token gradient in the shape Expo takes. Both of these have at least two stops. */
function ramp(definition: (typeof semanticGradient)["identity" | "identityEdge"]) {
  const [first, second, ...rest] = definition.stops;
  return {
    ...resolveGradientEndpoints(definition.angle),
    colors: [first.color, second.color, ...rest.map((stop) => stop.color)] as const,
    locations: [
      first.position / 100,
      second.position / 100,
      ...rest.map((stop) => stop.position / 100),
    ] as const,
  };
}

const styles = StyleSheet.create({
  edge: { borderRadius: identityCardShape.radius, padding: identityCardShape.edge },
  face: {
    flexDirection: "row",
    overflow: "hidden",
    borderRadius: identityCardShape.radius - identityCardShape.edge,
  },
  // A share of the width, so it sets the least height and lets the words pass it.
  proportion: { width: 0, paddingTop: `${100 / identityCardShape.ratio}%` },
  body: {
    flex: 1,
    justifyContent: "space-between",
    gap: 16,
    padding: identityCardShape.padding,
  },
  // A long handle at a large text size takes its own line instead of being cut.
  top: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 12,
    rowGap: 4,
  },
  mark: { flexDirection: "row", alignItems: "center", gap: 8 },
  shrink: { flexShrink: 1 },
  foot: { flexDirection: "row", alignItems: "flex-end", gap: 12 },
  who: { flex: 1, gap: 7 },
  pressed: { opacity: 0.8 },
});
