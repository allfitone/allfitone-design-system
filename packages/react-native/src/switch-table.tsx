/**
 * Several on/off settings that share the same channels, set out as a table: one row per
 * thing, one switch per channel, under the channels' names.
 *
 * **Why not a `Switch` per channel.** A `Switch` draws its own label at the row's start,
 * so six notification kinds by two channels would be twelve rows saying «Push» and
 * «Correo» again and again. Here the channels are said once, as column headers, and each
 * row names its kind once — «Permisos», «Seguridad» — with an optional caption under it
 * such as «Siempre activo».
 *
 * **The columns are data.** `columns` sets how many channels there are and what each is
 * called; a row's `cells` holds one entry per column key. A key a row leaves out draws
 * nothing there, for a kind that one channel never carries.
 *
 * **A cell can refuse a change in two ways.** `disabled` is a channel that cannot be used
 * — push while the phone has no permission — and a whole column can be disabled at once.
 * `locked` stays on and cannot be turned off — security notices — and is drawn on but
 * quieted. A disabled channel wins over a lock: a locked row on an unusable channel would
 * promise a notice that never arrives. The rules live in `switch-look.ts`.
 *
 * **Every cell is its own switch.** Role `switch`, `checked` and `disabled` in its state,
 * and the name «<row>, <column>» — «Permisos, Correo» — so a screen reader moving cell
 * by cell always knows which setting it is on. The column headers are hidden from it
 * because every name already carries them. Each cell is 60 wide and 48 tall, above the
 * 44 pt and 48 dp targets, and the thumb jumps rather than slides under reduced motion,
 * as `Switch` does.
 *
 * The card is a `ContentGroup`: same surface, radius, inset and hairline between rows.
 */

import { StyleSheet, View, Pressable, type StyleProp, type ViewStyle } from "react-native";

import { ContentGroup } from "./content-row.js";
import {
  SWITCH_CELL_HEIGHT,
  SWITCH_COLUMN_WIDTH,
  switchCellName,
  switchCellState,
  type SwitchCellInput,
} from "./switch-look.js";
import { SwitchTrack } from "./switch.js";
import { Text } from "./text.js";

export {
  switchCellName,
  switchCellState,
  type SwitchCellInput,
  type SwitchCellState,
} from "./switch-look.js";

export type SwitchTableCell = SwitchCellInput;

export interface SwitchTableColumn<C extends string = string> {
  readonly key: C;
  /** The channel's name, drawn over its column and spoken after the row's label. */
  readonly label: string;
  /** Every cell in the column is unavailable, such as push without the phone's permission. */
  readonly disabled?: boolean;
}

export interface SwitchTableRow<C extends string = string> {
  readonly key: string;
  /** What the row turns on, in the control role. Starts every cell's accessible name. */
  readonly label: string;
  /** A short fact under the label, in the muted role: «Siempre activo». */
  readonly caption?: string;
  /** One entry per column key; a key left out draws nothing in that column. */
  readonly cells: Readonly<Partial<Record<C, SwitchTableCell>>>;
}

export interface SwitchTableProps<C extends string = string> {
  readonly columns: readonly SwitchTableColumn<C>[];
  readonly rows: readonly SwitchTableRow<C>[];
  /** Called with the row, the column and the value the person asked for. */
  readonly onChange: (rowKey: string, columnKey: C, value: boolean) => void;
  /** Each cell takes `<testID>-<rowKey>-<columnKey>`. */
  readonly testID?: string;
  readonly style?: StyleProp<ViewStyle>;
}

export function SwitchTable<C extends string = string>({
  columns,
  rows,
  onChange,
  testID,
  style,
}: SwitchTableProps<C>) {
  const header = (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.header}
    >
      <View style={styles.label} />
      {columns.map((column) => (
        <Text
          key={column.key}
          role="control"
          size="xs"
          color={column.disabled ? "disabled" : "muted"}
          align="right"
          numberOfLines={1}
          style={styles.column}
        >
          {column.label}
        </Text>
      ))}
    </View>
  );

  const lines = rows.map((row) => (
    <View key={row.key} style={styles.row}>
      <View
        accessible
        accessibilityLabel={[row.label, row.caption].filter(Boolean).join(". ")}
        style={styles.label}
      >
        <Text role="control" size="sm">
          {row.label}
        </Text>
        {row.caption === undefined ? null : (
          <Text role="body" size="xs" color="muted">
            {row.caption}
          </Text>
        )}
      </View>
      {columns.map((column) => {
        const cell = row.cells[column.key];
        if (cell === undefined) return <View key={column.key} style={styles.column} />;
        const state = switchCellState(cell, column.disabled === true);
        return (
          <Pressable
            key={column.key}
            accessibilityRole="switch"
            accessibilityLabel={switchCellName(row.label, column.label)}
            accessibilityState={{ checked: state.checked, disabled: !state.interactive }}
            disabled={!state.interactive}
            onPress={() => onChange(row.key, column.key, !state.checked)}
            testID={testID === undefined ? undefined : `${testID}-${row.key}-${column.key}`}
            style={({ pressed }) => [
              styles.column,
              styles.cell,
              { opacity: pressed && state.interactive ? 0.8 : 1 },
            ]}
          >
            <SwitchTrack paint={state.paint} value={state.checked} />
          </Pressable>
        );
      })}
    </View>
  ));

  // The header shares the first child with the first row, so no hairline falls under it.
  const [first, ...rest] = lines;
  return (
    <ContentGroup style={style}>
      <View>
        {header}
        {first}
      </View>
      {rest}
    </ContentGroup>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "flex-end", paddingTop: 14 },
  row: { flexDirection: "row", alignItems: "center", paddingVertical: 6 },
  label: { flex: 1, gap: 3, paddingRight: 12 },
  column: { width: SWITCH_COLUMN_WIDTH },
  cell: { minHeight: SWITCH_CELL_HEIGHT, alignItems: "flex-end", justifyContent: "center" },
});
