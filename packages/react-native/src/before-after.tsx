/**
 * A figure as it is, and as somebody proposes it: two tiles in one card with an arrow
 * between them.
 *
 * The first use is a coach's correction of a set — «Lo que registraste: 100 kg × 6»
 * beside «Lo que propone: 100 kg × 8» — where the person must see both before accepting
 * either. **The left tile is quiet** (the muted ground, its label muted and its figure in
 * the secondary ink) because it is what stands today. **The right tile carries the
 * accent** — the tonal ground, its edge and its label — because it is the one being
 * decided. Both figures are set in the poster face, the way a row sets its figure.
 *
 * **Every word is the caller's.** Labels and values arrive as data, and the pair is read
 * as one element built from them — «Lo que registraste: 100 kg × 6. Lo que propone:
 * 100 kg × 8» — or from `accessibilityLabel`, for a value a screen reader would spell
 * oddly («×»). The arrow is decorative: the reading already says which comes first.
 *
 * **It wraps rather than clips.** Labels and values may run to a second line, and at a
 * large text scale the tiles stack with the arrow pointing down (`before-after-look.ts`).
 *
 * `caption` places the change above the pair — «Pierna · vie 22 ago · serie 3» — and
 * `children` go under a hairline, for the reason given with it. Nothing here is a target
 * and nothing moves, so there is no press state and no motion to reduce.
 */

import {
  StyleSheet,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type { ReactNode } from "react";

import {
  beforeAfterLayout,
  beforeAfterReading,
  type BeforeAfterSide,
} from "./before-after-look.js";
import { FoundationIcon } from "./icons.js";
import { Text } from "./text.js";
import { useTheme } from "./theme.js";

export {
  BEFORE_AFTER_STACK_SCALE,
  beforeAfterLayout,
  beforeAfterReading,
  type BeforeAfterSide,
} from "./before-after-look.js";

/** The radius of a field, which each tile is drawn as. */
const TILE_RADIUS = 14;

export interface BeforeAfterProps {
  /** What stands today, drawn quiet on the left. */
  readonly before: BeforeAfterSide;
  /** What is proposed, drawn in the accent on the right. */
  readonly after: BeforeAfterSide;
  /** A muted line above the pair that places the change: «Pierna · serie 3». */
  readonly caption?: string;
  /** Replaces the reading built from the labels and values. */
  readonly accessibilityLabel?: string;
  /** Drawn under a hairline, below the pair: the reason for the change. */
  readonly children?: ReactNode;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
}

export function BeforeAfter({
  before,
  after,
  caption,
  accessibilityLabel,
  children,
  testID,
  style,
}: BeforeAfterProps) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const layout = beforeAfterLayout(fontScale);
  const stacked = layout.direction === "column";

  return (
    <View
      testID={testID}
      style={[
        styles.card,
        {
          backgroundColor: theme.color.background.surface,
          borderColor: theme.color.border.subtle,
          borderRadius: theme.semanticRadius.panel,
          paddingHorizontal: theme.semanticSpacing.cardInset,
          gap: theme.spacing[3],
        },
        style,
      ]}
    >
      {caption === undefined ? null : (
        <Text role="control" size="xs" color="muted">
          {caption}
        </Text>
      )}

      <View
        accessible
        accessibilityLabel={accessibilityLabel ?? beforeAfterReading(before, after)}
        style={[styles.pair, { flexDirection: layout.direction }]}
      >
        <View
          style={[
            styles.tile,
            stacked ? null : styles.half,
            {
              backgroundColor: theme.color.background.surfaceMuted,
              borderColor: theme.color.background.surfaceMuted,
            },
          ]}
        >
          <Text role="control" size="xs" color="muted">
            {before.label}
          </Text>
          <Text role="poster" size="xl" color="secondary">
            {before.value}
          </Text>
        </View>

        <View style={[styles.arrow, { transform: [{ rotate: `${layout.arrowTurn}deg` }] }]}>
          <FoundationIcon name="forward" size="sm" color={theme.color.icon.accent} decorative />
        </View>

        <View
          style={[
            styles.tile,
            stacked ? null : styles.half,
            {
              backgroundColor: theme.color.accent.tonal,
              borderColor: theme.color.accent.tonalBorder,
            },
          ]}
        >
          <Text role="control" size="xs" color="accent">
            {after.label}
          </Text>
          <Text role="poster" size="xl">
            {after.value}
          </Text>
        </View>
      </View>

      {children === undefined ? null : (
        <>
          <View style={[styles.rule, { backgroundColor: theme.color.border.subtle }]} />
          <View style={styles.after}>{children}</View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, paddingVertical: 14 },
  pair: { alignItems: "stretch", gap: 12 },
  // Same edge width on both tiles, so the accented one is not a point larger.
  tile: { borderWidth: 1, borderRadius: TILE_RADIUS, padding: 14, gap: 6 },
  half: { flex: 1, flexBasis: 0 },
  arrow: { alignSelf: "center" },
  rule: { height: StyleSheet.hairlineWidth * 2 },
  after: { gap: 4 },
});
