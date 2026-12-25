/**
 * One fact from the assistant, set inside somebody else's screen: its mark and a short
 * sentence. When there is something to decide, it is an `AssistantCard` instead.
 *
 * The mark sits on the sentence's first line, so a phrase that wraps keeps it at the top.
 */

import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { AssistantMark, type AssistantMarkState } from "./assistant-mark.js";
import { Text } from "./text.js";

export type AssistantLineProps = {
  readonly children: ReactNode;
  /** The state the mark is drawn in. */
  readonly state?: AssistantMarkState | undefined;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
};

export function AssistantLine({ children, state, testID, style }: AssistantLineProps) {
  return (
    <View testID={testID} style={[styles.line, style]}>
      <View style={styles.mark}>
        <AssistantMark size={18} state={state} />
      </View>
      <Text role="body" size="sm" style={styles.phrase}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: "row", alignItems: "flex-start", gap: 8, minHeight: 28 },
  // Centres an 18 mark on the first line of 14 type set at 1.5.
  mark: { marginTop: 1.5 },
  phrase: { flex: 1 },
});
