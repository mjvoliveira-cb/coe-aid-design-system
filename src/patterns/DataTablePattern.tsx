import { type Key, type ReactNode } from "react";
import { Table, type TableColumn } from "../components/Table";

export interface DataTablePatternProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  getRowKey: (row: Row) => Key;
  caption?: ReactNode;
  emptyState?: ReactNode;
  rowActions?: (row: Row) => ReactNode;
  rowActionsLabel?: ReactNode;
  className?: string;
}

export function DataTablePattern<Row>({
  caption,
  className,
  columns,
  emptyState = "No data available.",
  getRowKey,
  rowActions,
  rowActionsLabel = "Actions",
  rows,
}: DataTablePatternProps<Row>) {
  const patternColumns: readonly TableColumn<Row>[] =
    rowActions == null
      ? columns
      : [
          ...columns,
          {
            key: "aid-ds-row-actions",
            header: rowActionsLabel,
            render: (row) => (
              <div className="aid-ds-data-table__row-actions">
                {rowActions(row)}
              </div>
            ),
          },
        ];

  return (
    <Table
      caption={caption}
      className={["aid-ds-data-table", className].filter(Boolean).join(" ")}
      columns={patternColumns}
      emptyMessage={emptyState}
      getRowKey={getRowKey}
      rows={rows}
    />
  );
}

DataTablePattern.displayName = "DataTablePattern";
