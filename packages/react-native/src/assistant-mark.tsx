/**
 * The assistant's mark, drawn for the phone.
 *
 * The dot and the arc are two layers, so the dotted arc can breathe while the assistant
 * thinks without the dot fading with it, and without animating an SVG attribute, which
 * cannot run on the native driver.
 *
 * It is decorative unless it is given a name: beside the assistant's name on a card, the
 * name already says who speaks. The rules — ink, disc, ring, dots, the pulse and reduced
 * motion — live in `assistant-mark-look.ts`.
 */

import { useEffect } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Reanimated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { Circle, G, Path, Svg } from "react-native-svg";

import {
  assistantMarkGeometry as geometry,
  assistantMarkLook,
  assistantMarkMotion,
  type AssistantMarkState,
} from "./assistant-mark-look.js";
import { useTheme } from "./theme.js";

export type { AssistantMarkState } from "./assistant-mark-look.js";

export type AssistantMarkProps = {
  /** Width and height in points. Default 20. */
  readonly size?: number;
  /** What the assistant is doing. Without one, the plain mark. */
  readonly state?: AssistantMarkState | undefined;
  /** When set, the mark is read as an image with this name. */
  readonly accessibilityLabel?: string | undefined;
  /** Overrides the phone's own setting, as `Skeleton` does. */
  readonly reduceMotion?: boolean | undefined;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
};

export function AssistantMark({
  size = 20,
  state,
  accessibilityLabel,
  reduceMotion,
  style,
  testID,
}: AssistantMarkProps) {
  const theme = useTheme();
  const systemReduced = useReducedMotion();
  const look = assistantMarkLook(state);
  const pulse = assistantMarkMotion(state, reduceMotion ?? systemReduced);
  const opacity = useSharedValue<number>(pulse.rest);

  useEffect(() => {
    if (!pulse.animates) {
      cancelAnimation(opacity);
      opacity.value = pulse.rest;
      return;
    }
    opacity.value = withRepeat(
      withTiming(pulse.dim, { duration: pulse.halfCycleMs, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => cancelAnimation(opacity);
  }, [pulse.animates, pulse.rest, pulse.dim, pulse.halfCycleMs, opacity]);

  const breathing = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const ink =
    look.ink === "onPrimary"
      ? theme.color.action.onPrimary
      : look.ink === "warning"
        ? theme.color.status.warning
        : theme.color.icon.accent;
  const viewBox = look.closed ? geometry.alertViewBox : geometry.viewBox;
  // About the disc's centre, so the inverted mark sits in the middle of its ground.
  const inset = look.disc
    ? `translate(${geometry.disc.cx} ${geometry.disc.cy}) scale(${geometry.proposingScale}) translate(${-geometry.disc.cx} ${-geometry.disc.cy})`
    : undefined;
  const dot = look.closed
    ? { cx: geometry.ring.cx, cy: geometry.ring.cy, r: geometry.dot.r }
    : geometry.dot;

  return (
    <View
      {...(testID === undefined ? {} : { testID })}
      {...(accessibilityLabel === undefined
        ? {
            accessible: false,
            accessibilityElementsHidden: true,
            importantForAccessibility: "no-hide-descendants" as const,
          }
        : { accessible: true, accessibilityRole: "image" as const, accessibilityLabel })}
      style={[{ width: size, height: size }, style]}
    >
      <Svg width={size} height={size} viewBox={viewBox} fill="none">
        {look.disc ? (
          <Circle
            cx={geometry.disc.cx}
            cy={geometry.disc.cy}
            r={geometry.disc.r}
            fill={theme.color.action.primary}
          />
        ) : null}
        <G {...(inset === undefined ? {} : { transform: inset })}>
          <Circle cx={dot.cx} cy={dot.cy} r={dot.r} fill={ink} />
        </G>
      </Svg>
      <Reanimated.View style={[StyleSheet.absoluteFill, breathing]}>
        <Svg width={size} height={size} viewBox={viewBox} fill="none">
          {look.closed ? (
            <Circle
              cx={geometry.ring.cx}
              cy={geometry.ring.cy}
              r={geometry.ring.r}
              stroke={ink}
              strokeWidth={geometry.stroke}
            />
          ) : (
            <G {...(inset === undefined ? {} : { transform: inset })}>
              <Path
                d={geometry.arc}
                stroke={ink}
                strokeWidth={geometry.stroke}
                strokeLinecap="round"
                opacity={look.arcOpacity}
                {...(look.dotted ? { strokeDasharray: [...geometry.dash] } : {})}
              />
            </G>
          )}
        </Svg>
      </Reanimated.View>
    </View>
  );
}
