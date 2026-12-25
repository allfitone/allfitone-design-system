/**
 * A row that reports a thing, rather than choosing it.
 *
 * `SelectableRow` is the row of a list somebody is picking from: it carries `selected`
 * and answers as a checkbox. A library is not a picker — the rows are the person's own
 * routines and programmes, and pressing one opens it. Bending the selectable row into
 * this would mean a required `selected` that is always false, which is a lie the
 * screen reader repeats out loud.
 *
 * **Three lines, and the third is the one worth having.** `note` is a fact about where
 * the thing lives — «En Fuerza básica», «Sin programa» — drawn in the accent so it
 * reads as a link between two things rather than more description. Its `quiet` tone is
 * for the absence of that fact, which is still worth saying and is not an alarm.
 *
 * `preview` is whatever marks the row: a cover, a figure, a photograph, a glyph. Like
 * `SelectableTile` and `CoverTile`, this component never learns what a routine or a
 * programme is; it is handed the art already drawn.
 *
 * **`trailing` is the whole difference between reading and acting.** A chevron says the
 * row opens; an action is a second target inside the row, which needs its own label
 * because «más opciones» on nine identical rows tells a screen reader nothing.
 *
 * **`icon` is the small mark, `preview` the picture.** A row that is told apart by
 * kind rather than by look — a pain, a limitation — carries a glyph on a quiet tile,
 * not a 56 px frame with a symbol lost in it. `tag` is a word about the row's kind set
 * beside its name, as a quiet `Badge`, so the caption stays free for the row's own
 * words.
 *
 * **A row may only report.** Without `onPress` it is not a target: no press, no chevron,
 * no inner action, and a screen reader reads it as text. «Pronto», «Sin gimnasio» and
 * a live state are facts, and a row that cannot open anything never pretends it can.
 * `value` is the row's latest figure before the chevron («70,2 kg»), small unless the
 * screen asks otherwise; a `badge` trailing says a state with the `Badge` itself.
 *
 * **A row may end in a control.** `choice` is a small `SegmentedControl` — «Sí / No» to
 * what a gym asks — and `button` the quiet danger button — «Quitar» — or, with
 * `variant: "secondary"`, the neutral pill that opens what the row reports — «Ver»,
 * «Decidir». Each is its own target, so a row that only reports may carry one; in a row
 * that opens, the button is also offered as the row's accessibility action, so a screen
 * reader that reads the row as one element still reaches it. `date` is the weekday and
 * the day, the way a session reads in a history; `previewMark` sets a glyph on the
 * preview's corner and `nameStyle="poster"` gives the name the figures' face.
 *
 * **A row may be a switch.** `switch` ends the row in the `SwitchTrack`, and the whole
 * row becomes the switch, as `Switch` is: pressed anywhere, read with the role `switch`,
 * its `checked` and its `disabled` — «Publicar en Apple Health». A switch that cannot
 * move quiets the row with it.
 *
 * **A notice is a row that was not yet read.** `unread` is the word that says so
 * («Sin leer»): given, a dot in the accent sits at the end of the name's line and the
 * word joins the accessible name, so the state never rests on the dot alone. `note` may
 * be several segments on one line, each in its tone — «Ayer · Vence en 29 días», the
 * deadline in `warning`.
 *
 * **Smaller and plainer when the screen asks.** `size="sm"` sets the name a step down and
 * the picture at 40, for a list of many — the variants of an exercise, the gyms. `tone=
 * "outlined"` is a link to somewhere else — «Dónde entrenas»: a bordered box on the
 * screen's own ground, its name in the body's weight. `captionTone="danger"` says what
 * failed — «Apple no pudo cobrar»; `valueTone` and `valueFace="data"` set an amount as
 * plain data rather than the accent figure; `iconShape="round"` puts the glyph on a disc.
 *
 * **`ContentGroup` puts several rows on one card**, divided by hairlines, the way a
 * settings list groups what belongs together. Rows inside it are `plain`; the group
 * owns the surface.
 */

import {
  Pressable,
  StyleSheet,
  View,
  type AccessibilityActionEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Children, createContext, useContext, type ReactNode } from "react";

import { Badge, badgeToneColor, type BadgeTone } from "./badge.js";
import { Button } from "./button.js";
import { SegmentedControl, type SegmentItem } from "./segmented-control.js";
import { SwitchTrack, switchPaint } from "./switch.js";
import type { BadgeVariant } from "./badge-look.js";
import { FoundationIcon, type IconName } from "./icons.js";
import { Text } from "./text.js";
import { useTheme } from "./theme.js";
import { withAlpha } from "./tokens.js";
import {
  ROW_NOTE_SEPARATOR,
  ROW_UNREAD_DOT,
  resolveRowTrailing,
  rowAccessibleName,
  rowButtonVariant,
  rowDensity,
  rowFrame,
  rowGlyphPaint,
  rowNameRole,
  rowNoteSegments,
  rowNoteSpoken,
  rowOpacity,
  rowTarget,
  rowTextLines,
  rowTitleShrink,
  rowValuePaint,
  rowValueSize,
  type RowButtonVariant,
  type RowNoteSegment,
  type RowNoteTone,
  type RowSize,
  type RowTone,
  type RowValueSize,
} from "./row-look.js";

export type { RowButtonVariant, RowNoteSegment, RowNoteTone } from "./row-look.js";

/** Set by `ContentGroup`, so its rows take the group's inset rather than their own card. */
export const Grouped = createContext(false);

/**
 * El cuadrado donde va el arte, y el blanco redondo de al lado.
 *
 * 56 y no 48 porque es lo que mide `CoverTile` en su tamaño pequeño, que es lo que estas
 * filas le pasan. Con 48 la ranura recortaba el azulejo por los cuatro lados y se comía
 * su borde: parecía que el componente no lo dibujaba, y lo dibujaba.
 */
const PREVIEW = 56;
/** The radius of a field, which an outlined row is drawn as. */
const FIELD_RADIUS = 14;
const GLYPH = 36;
const ACTION = 30;
/** The name of the row's accessibility action that runs its trailing button. */
const ROW_BUTTON_ACTION = "trailingButton";

export interface ContentRowProps {
  readonly name: string;
  readonly caption?: string;
  /**
   * One phrase, or segments on one line drawn apart by «·», each in its own tone. A
   * row that opens reads only its name and caption; a caller whose note must be heard
   * («Vence en 29 días») puts it in `accessibilityLabel`.
   */
  readonly note?: string | readonly RowNoteSegment[];
  /**
   * `quiet` for the absence of the fact the note reports, or a time; `warning` for a
   * deadline. The tone of every segment that names none. Default `accent`.
   */
  readonly noteTone?: RowNoteTone;
  /**
   * The word that says the row was not yet read («Sin leer»). Given, a dot in the
   * accent is drawn beside the name and the word is read after the row's name.
   */
  readonly unread?: string;
  readonly preview?: ReactNode;
  /** A glyph on a quiet tile, in place of a `preview`, for rows told apart by kind. */
  readonly icon?: IconName;
  /**
   * A mark drawn on that same tile, for one the icon set does not hold: the assistant's.
   * Given with `icon`, it is the one drawn.
   */
  readonly glyph?: ReactNode;
  /** A word about the row's kind, drawn beside the name as a quiet badge. */
  readonly tag?: string;
  /**
   * Tints the glyph's tile and colours the glyph; default is the accent on a quiet tile.
   * `quiet` is the secondary ink on that tile, for a settings list where no row is louder.
   */
  readonly iconTone?: BadgeTone | "quiet";
  /** The tone of `tag`. Default `accent`. */
  readonly tagTone?: BadgeTone;
  /** A glyph on the preview's corner, in the accent: a record set in that session. */
  readonly previewMark?: IconName;
  /** `poster` sets the name in the figures' face, as a history names its sessions. */
  readonly nameStyle?: "default" | "poster";
  /**
   * Without it the row only reports: it is not a target and ends in no chevron. A row
   * that ends in a `switch` is the switch, and its press flips it instead.
   */
  readonly onPress?: () => void;
  /** The row's latest figure, before the trailing: «70,2 kg». */
  readonly value?: string;
  /** Default `sm`, so the figure never outweighs the row's name. */
  readonly valueSize?: RowValueSize;
  /** `primary` or `muted` set the figure in plain ink instead of the accent. */
  readonly valueTone?: "accent" | "primary" | "muted";
  /** `data` sets the figure upright, as an amount among others. Default `poster`. */
  readonly valueFace?: "poster" | "data";
  /** `danger` for a caption that says what failed. Default `muted`. */
  readonly captionTone?: "muted" | "danger";
  /** `round` puts the glyph on a disc instead of the rounded tile. */
  readonly iconShape?: "square" | "round";
  /** `sm` for a list of many: the name a step down, the picture at 40. */
  readonly size?: RowSize;
  /**
   * Filled by default; `plain` for a row that is an entrance rather than a thing;
   * `outlined` for a link to somewhere else, a bordered box with the name in body weight.
   */
  readonly tone?: RowTone;
  readonly trailing?: Trailing;
  readonly disabled?: boolean;
  readonly accessibilityLabel?: string;
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
}

type Trailing =
  | {
      readonly kind: "chevron";
      readonly tone?: "muted" | "accent";
      /** `forward` is the arrow a link to another screen ends in. Default `next`. */
      readonly glyph?: "next" | "forward";
    }
  | {
      readonly kind: "action";
      readonly icon: IconName;
      readonly accessibilityLabel: string;
      readonly onPress: () => void;
    }
  | {
      readonly kind: "badge";
      readonly label: string;
      readonly tone?: BadgeTone;
      readonly variant?: BadgeVariant;
      readonly uppercase?: boolean;
      readonly dot?: boolean;
    }
  | {
      readonly kind: "choice";
      readonly items: readonly SegmentItem[];
      readonly value: string;
      readonly onChange: (value: string) => void;
      readonly accessibilityLabel: string;
    }
  | {
      readonly kind: "button";
      readonly label: string;
      readonly onPress: () => void;
      readonly accessibilityLabel?: string;
      /** `secondary` for the neutral pill that opens («Ver»). Default `quietDanger`. */
      readonly variant?: RowButtonVariant;
    }
  | {
      /** The row becomes the switch: its name is the switch's, its press flips it. */
      readonly kind: "switch";
      readonly value: boolean;
      readonly onChange: (value: boolean) => void;
      readonly disabled?: boolean;
    }
  | { readonly kind: "date"; readonly weekday: string; readonly day: string }
  | { readonly kind: "none" };

export function ContentRow({
  name,
  caption,
  note,
  noteTone = "accent",
  unread,
  preview,
  previewMark,
  nameStyle = "default",
  icon,
  glyph,
  tag,
  iconTone,
  tagTone = "accent",
  onPress,
  value,
  valueSize,
  valueTone,
  valueFace,
  captionTone = "muted",
  iconShape = "square",
  size,
  tone = "surface",
  trailing,
  disabled,
  accessibilityLabel,
  testID,
  style,
}: ContentRowProps) {
  const theme = useTheme();
  const grouped = useContext(Grouped);
  const end = resolveRowTrailing(onPress !== undefined, trailing);
  const paint = rowGlyphPaint(iconTone);
  const lines = rowTextLines(end.kind);
  const target = rowTarget(onPress !== undefined, end.kind);
  const switchOff = end.kind === "switch" && (end.disabled === true || disabled === true);
  const strength = { opacity: rowOpacity({ target, disabled: switchOff }) };
  const segments = rowNoteSegments(note, noteTone);
  const spokenName = rowAccessibleName({ name, accessibilityLabel, unread });
  const noteInk = (tone: RowNoteTone) => ({
    color:
      tone === "warning"
        ? theme.color.status.warning
        : tone === "accent"
          ? theme.color.text.accent
          : theme.color.text.muted,
  });
  const glyphInk =
    paint === "accent"
      ? theme.color.icon.accent
      : paint === "quiet"
        ? theme.color.icon.secondary
        : badgeToneColor(theme, iconTone as BadgeTone);
  const glyphGround =
    paint === "tone" ? withAlpha(glyphInk, 0.14) : theme.color.background.surfaceMuted;
  const tiled = icon !== undefined || glyph !== undefined;
  const density = rowDensity({ size, hasIcon: tiled, hasPreview: preview !== undefined });
  const shape = rowFrame({ tone, grouped });
  const figure = rowValuePaint({ tone: valueTone, face: valueFace });
  const frame = [
    styles.base,
    grouped ? styles.grouped : null,
    shape.edge ? styles.outlined : null,
    {
      backgroundColor:
        shape.ground === "surface" ? theme.color.background.surface : "transparent",
      borderRadius: { card: theme.semanticRadius.card, field: FIELD_RADIUS, none: 0 }[
        shape.radius
      ],
    },
    shape.edge ? { borderColor: theme.color.border.subtle } : null,
  ];

  const body = (
    <>
      {preview === undefined ? null : (
        <View style={strength}>
          <View
            style={[
              styles.preview,
              density.preview === PREVIEW
                ? null
                : { width: density.preview, height: density.preview, borderRadius: 12 },
            ]}
          >
            {preview}
          </View>
          {previewMark === undefined ? null : (
            <View
              style={[
                styles.mark,
                {
                  backgroundColor: theme.color.icon.accent,
                  borderColor: theme.color.background.surface,
                },
              ]}
            >
              <FoundationIcon
                name={previewMark}
                customSize={10}
                color={theme.color.text.inverse}
                decorative
              />
            </View>
          )}
        </View>
      )}
      {!tiled ? null : (
        <View
          style={[
            styles.glyph,
            { backgroundColor: glyphGround },
            iconShape === "round" ? { borderRadius: GLYPH / 2 } : null,
            strength,
          ]}
        >
          {glyph ??
            (icon === undefined ? null : (
              <FoundationIcon name={icon} size="sm" color={glyphInk} decorative />
            ))}
        </View>
      )}

      <View style={[styles.text, grouped ? styles.groupedText : null, strength]}>
        <View style={styles.title}>
          {nameStyle === "poster" ? (
            <Text role="poster" size="md" uppercase numberOfLines={1} style={styles.shrink}>
              {name}
            </Text>
          ) : (
            // Simple, or Android lays the shrinking name out narrower than it measured it and
            // drops the last word onto a line with no height: «Atlas Box» read «Atlas».
            <Text
              role={rowNameRole(tone)}
              size={density.name}
              numberOfLines={lines}
              textBreakStrategy="simple"
              style={styles.shrink}
            >
              {name}
            </Text>
          )}
          {tag === undefined ? null : (
            <Badge
              label={tag}
              tone={tagTone}
              variant="quiet"
              style={{ flexShrink: rowTitleShrink().tag }}
            />
          )}
          {unread === undefined ? null : (
            <View style={[styles.unread, { backgroundColor: theme.color.icon.accent }]} />
          )}
        </View>
        {caption === undefined ? null : (
          <Text role="body" size="xs" color={captionTone} numberOfLines={lines}>
            {caption}
          </Text>
        )}
        {segments.length === 0 ? null : (
          <Text role="control" size="xs" color="muted" numberOfLines={1}>
            {segments.map((part, index) => (
              <Text key={index} role="control" size="xs" style={noteInk(part.tone)}>
                {index > 0 ? ROW_NOTE_SEPARATOR : ""}
                {part.text}
              </Text>
            ))}
          </Text>
        )}
      </View>

      {value === undefined ? null : (
        <Text
          role={figure.role}
          size={rowValueSize(valueSize)}
          color={figure.ink}
          numberOfLines={1}
          style={strength}
        >
          {value}
        </Text>
      )}

      {end.kind === "chevron" ? (
        <FoundationIcon
          name={end.glyph ?? "next"}
          size={end.glyph === "forward" ? "sm" : "xs"}
          color={end.tone === "accent" ? theme.color.icon.accent : theme.color.icon.secondary}
          decorative
        />
      ) : end.kind === "badge" ? (
        <Badge {...badgeOf(end)} style={styles.badge} />
      ) : end.kind === "choice" ? (
        <SegmentedControl
          size="sm"
          items={end.items}
          value={end.value}
          onChange={end.onChange}
          accessibilityLabel={end.accessibilityLabel}
        />
      ) : end.kind === "button" ? (
        <Button
          label={end.label}
          variant={rowButtonVariant(end.variant)}
          size="sm"
          onPress={end.onPress}
          {...(end.accessibilityLabel === undefined
            ? {}
            : { accessibilityLabel: end.accessibilityLabel })}
        />
      ) : end.kind === "switch" ? (
        <SwitchTrack
          paint={switchPaint({ value: end.value, disabled: switchOff })}
          value={end.value}
        />
      ) : end.kind === "date" ? (
        <View style={styles.date}>
          {/* Text reads in the body face and the figure in the straight data face:
              the italic poster is for brand headlines, never for a measured value. */}
          <Text role="body" size="xs" color="secondary">
            {end.weekday}
          </Text>
          <Text role="data" size="2xl">
            {end.day}
          </Text>
        </View>
      ) : end.kind === "action" ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={end.accessibilityLabel}
          onPress={end.onPress}
          hitSlop={8}
          style={({ pressed }) => [
            styles.action,
            {
              backgroundColor: theme.color.background.surfaceMuted,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <FoundationIcon
            name={end.icon}
            size="xs"
            color={theme.color.icon.secondary}
            decorative
          />
        </Pressable>
      ) : null}
    </>
  );

  if (end.kind === "switch") {
    const { value: on, onChange } = end;
    return (
      <Pressable
        accessibilityRole="switch"
        accessibilityLabel={spokenName}
        {...(caption === undefined ? {} : { accessibilityHint: caption })}
        accessibilityState={{ checked: on, disabled: switchOff }}
        disabled={switchOff}
        onPress={() => onChange(!on)}
        testID={testID}
        style={({ pressed }) => [...frame, { opacity: pressed && !switchOff ? 0.8 : 1 }, style]}
      >
        {body}
      </Pressable>
    );
  }

  if (onPress === undefined) {
    const spoken = [
      name,
      unread,
      caption,
      rowNoteSpoken(segments),
      value,
      end.kind === "badge" ? end.label : undefined,
      end.kind === "date" ? `${end.weekday} ${end.day}` : undefined,
    ];
    return (
      <View
        accessible
        accessibilityLabel={
          accessibilityLabel === undefined ? spoken.filter(Boolean).join(". ") : spokenName
        }
        testID={testID}
        style={[...frame, style]}
      >
        {body}
      </View>
    );
  }

  // The row is read as one element, which hides the button inside it from VoiceOver;
  // offered as the row's action, the button stays reachable without leaving the row.
  const inner = end.kind === "button" ? end : undefined;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spokenName}
      accessibilityHint={caption}
      {...(inner === undefined
        ? {}
        : {
            accessibilityActions: [
              { name: ROW_BUTTON_ACTION, label: inner.accessibilityLabel ?? inner.label },
            ],
            onAccessibilityAction: (event: AccessibilityActionEvent) => {
              if (event.nativeEvent.actionName === ROW_BUTTON_ACTION) inner.onPress();
            },
          })}
      accessibilityState={{ disabled: disabled === true }}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [...frame, { opacity: pressed && !disabled ? 0.7 : 1 }, style]}
    >
      {body}
    </Pressable>
  );
}

/** The trailing's badge props, without the `kind` that only the row reads. */
function badgeOf({ kind: _kind, ...badge }: Extract<Trailing, { kind: "badge" }>) {
  return badge;
}

/**
 * Several rows on one card, divided by hairlines. The rows inside take the group's inset
 * and lose their own surface, so a row reads the same here whatever `tone` it was given.
 */
export function ContentGroup({
  children,
  style,
}: {
  readonly children: ReactNode;
  readonly style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const rows = Children.toArray(children);
  return (
    <View
      style={[
        styles.group,
        {
          backgroundColor: theme.color.background.surface,
          borderColor: theme.color.border.subtle,
          borderRadius: theme.semanticRadius.panel,
        },
        style,
      ]}
    >
      <Grouped.Provider value>
        {rows.map((row, index) => (
          <View key={index}>
            {index > 0 ? (
              <View style={[styles.divider, { backgroundColor: theme.color.border.subtle }]} />
            ) : null}
            {row}
          </View>
        ))}
      </Grouped.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  grouped: { paddingHorizontal: 0, paddingVertical: 14 },
  outlined: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 14 },
  preview: {
    width: PREVIEW,
    height: PREVIEW,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  text: { flex: 1, gap: 2 },
  groupedText: { gap: 3 },
  title: { flexDirection: "row", alignItems: "center", gap: 8 },
  shrink: { flexShrink: 1 },
  badge: { alignSelf: "center" },
  unread: {
    width: ROW_UNREAD_DOT,
    height: ROW_UNREAD_DOT,
    borderRadius: ROW_UNREAD_DOT / 2,
    marginLeft: "auto",
    flexShrink: 0,
  },
  date: { alignItems: "center", minWidth: 40 },
  mark: {
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  glyph: {
    width: GLYPH,
    height: GLYPH,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  group: { borderWidth: 1, overflow: "hidden", paddingHorizontal: 16, paddingVertical: 2 },
  divider: { height: StyleSheet.hairlineWidth * 2 },
  action: {
    width: ACTION,
    height: ACTION,
    borderRadius: ACTION / 2,
    alignItems: "center",
    justifyContent: "center",
  },
});
