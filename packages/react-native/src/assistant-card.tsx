/**
 * What the assistant says when there is something to do about it: its mark and its name,
 * one sentence, what supports it, and the actions.
 *
 * **It is known by the mark and the label, not by a colour.** The signal belongs to the
 * whole product — a primary button anywhere is cyan — so a tint alone would not say who
 * is speaking. The outline and the glow only set it apart from the cards around it.
 *
 * **The card holds no words of its own.** The name on the label, the sentence and the
 * actions are the product's, in the person's language.
 *
 * The actions wrap: two fit a phone's width side by side, and a third falls under them
 * rather than squeezing all three.
 */

import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { AssistantMark, type AssistantMarkState } from "./assistant-mark.js";
import { Text } from "./text.js";
import { useTheme } from "./theme.js";
import { withAlpha } from "./tokens.js";

export type AssistantCardProps = {
  /** The assistant's name and, if it helps, what this is: «Spot · Propuesta». */
  readonly label: string;
  /** The state the mark is drawn in. */
  readonly state?: AssistantMarkState | undefined;
  /** The one sentence. */
  readonly title: string;
  /** What supports it: the figures, the sessions, a before and after. */
  readonly children?: ReactNode;
  /** The actions, each a `Button`. */
  readonly actions?: ReactNode;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
};

export function AssistantCard({
  label,
  state,
  title,
  children,
  actions,
  testID,
  style,
}: AssistantCardProps) {
  const theme = useTheme();

  return (
    <View
      testID={testID}
      style={[
        styles.card,
        {
          backgroundColor: theme.color.background.surface,
          borderColor: withAlpha(theme.color.border.accent, 0.55),
          borderRadius: theme.semanticRadius.panel,
          padding: theme.spacing[4],
          shadowColor: theme.color.action.primary,
        },
        style,
      ]}
    >
      <View style={styles.label}>
        <AssistantMark size={state === "proposing" ? 22 : 18} state={state} />
        <Text role="label" size="xs" color="accent" uppercase style={styles.grow}>
          {label}
        </Text>
      </View>

      <Text role="control" size="lg">
        {title}
      </Text>

      {children === undefined || children === null ? null : <View>{children}</View>}

      {actions === undefined || actions === null ? null : (
        <View style={styles.actions}>{actions}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // The glow is iOS's; Android keeps the outline alone, as an elevation would grey it.
  card: {
    gap: 12,
    borderWidth: 1,
    shadowOpacity: 0.14,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  label: { flexDirection: "row", alignItems: "center", gap: 8 },
  grow: { flex: 1 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});
