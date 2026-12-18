/**
 * A block in the shape of content that has not arrived yet.
 *
 * Space showed only a sentence while it loaded — «Cargando tu día…» — and then the whole
 * screen appeared at once. A few blocks laid out like the screen that is coming make the
 * wait read shorter and keep the layout from jumping when the data lands.
 *
 * The block is hidden from assistive technology: the screen that waits says so once.
 * The rules — corners per shape, the pulse, reduced motion — live in `skeleton-look.ts`.
 */

import { useEffect } from "react";
import type { DimensionValue, StyleProp, ViewStyle } from "react-native";
import Reanimated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import {
  skeletonMotion,
  skeletonRadius,
  skeletonWidth,
  type SkeletonShape,
} from "./skeleton-look.js";
import { useTheme } from "./theme.js";

export type { SkeletonShape } from "./skeleton-look.js";

export type SkeletonProps = {
  /** In points or a percentage. Default: the full width. Ignored by a circle. */
  readonly width?: DimensionValue;
  readonly height: number;
  /** `line` for text, `block` for a card or picture, `circle` for an avatar. */
  readonly shape?: SkeletonShape;
  /** Overrides the phone's own setting, as `Toast` does. */
  readonly reduceMotion?: boolean | undefined;
  readonly style?: StyleProp<ViewStyle>;
  readonly testID?: string;
};

export function Skeleton({
  width = "100%",
  height,
  shape = "line",
  reduceMotion,
  style,
  testID,
}: SkeletonProps) {
  const theme = useTheme();
  const systemReduced = useReducedMotion();
  const pulse = skeletonMotion(reduceMotion ?? systemReduced);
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

  return (
    <Reanimated.View
      {...(testID === undefined ? {} : { testID })}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width: skeletonWidth(shape, width, height),
          height,
          borderRadius: skeletonRadius(shape),
          backgroundColor: theme.color.background.surfaceMuted,
        },
        breathing,
        style,
      ]}
    />
  );
}
