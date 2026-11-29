import type { CSSProperties, ReactNode } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@allfitone/react/components/table";

import { CopyCode } from "@/components/copy-code";

type TokenTableProps = {
  /** Names the table and its scroll region; unique within the page. */
  label: string;
  columns: readonly string[];
  children: ReactNode;
};

/**
 * Name, custom property and value: the three things a product needs from a
 * token. Built on the public Table so the reference inherits its overflow
 * region and its keyboard contract on narrow screens.
 */
export function TokenTable({ label, columns, children }: TokenTableProps) {
  return (
    <Table
      className="token-table"
      density="compact"
      aria-label={label}
      scrollAreaLabel={`${label}, scrollable table`}
    >
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column}>{column}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  );
}

export { TableCell as TokenCell, TableRow as TokenRow };

/** Token name, with an optional color chip in front of it. */
export function TokenName({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span className="token-name">
      {color ? <ColorChip color={color} /> : null}
      {children}
    </span>
  );
}

export function ColorChip({ color }: { color: string }) {
  return (
    <span
      className="color-chip"
      style={{ "--chip-color": color } as CSSProperties}
      aria-hidden="true"
    />
  );
}

export function TokenVariable({ name }: { name: string }) {
  return <CopyCode value={name} />;
}
