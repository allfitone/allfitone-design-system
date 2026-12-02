/**
 * What a screen says when its list has nothing in it.
 *
 * The same block the web adapter calls `Empty`: a mark, a title that says the state —
 * «Estás al día» — and a phrase that says what will arrive here and from where. An empty
 * list is not an error, so nothing here wears a status colour; the mark is the accent's
 * quiet `HeroMark`.
 *
 * **Every word is the caller's.** The block names nothing on its own, because what a
 * notices screen and a history screen lack are different things said differently.
 *
 * The title is a header to a screen reader, so a person who lands on the screen hears
 * the state first; the phrase follows as text and the mark is not announced. `children`
 * is the next action, when there is one, set under the phrase.
 *
 * The block centres itself on its own axis and takes no height of its own: the screen
 * decides where it sits — in the middle of the space the list would fill.
 */

import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import type { ReactNode } from "react";

import { emptyLook } from "./hero-mark-look.js";
import { HeroMark } from "./hero-mark.js";
import type { IconName } from "./icons.js";
import { Text } from "./text.js";

export { emptyLook, type EmptyLook } from "./hero-mark-look.js";

export type EmptyProps = {
  /** The glyph in the mark. */
  readonly icon: IconName;
  /** The state, said as the screen's header: «Estás al día». */
  readonly title: string;
  /** What arrives here and from where. */
  readonly body?: string;
  /** The next action, when there is one, under the phrase. */
  readonly children?: ReactNode;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
};

export function Empty({ icon, title, body, children, testID, style }: EmptyProps) {
  const look = emptyLook();
  return (
    <View testID={testID} style={[styles.block, style]}>
      <HeroMark icon={icon} style={{ marginBottom: look.markGap }} />
      <Text role="heading" size="xl" align="center" accessibilityRole="header">
        {title}
      </Text>
      {body === undefined ? null : (
        <Text
          role="body"
          size="sm"
          color="secondary"
          align="center"
          style={{ marginTop: look.textGap }}
        >
          {body}
        </Text>
      )}
      {children === undefined ? null : (
        <View style={[styles.action, { marginTop: look.actionGap }]}>{children}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { alignItems: "center", justifyContent: "center" },
  action: { alignSelf: "stretch", alignItems: "center" },
});
