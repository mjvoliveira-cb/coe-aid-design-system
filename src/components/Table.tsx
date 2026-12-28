import { type Key, type ReactNode } from "react";

export interface TableColumn<Row> {
  key: string;
  header: ReactNode;
  render: (row: Row) => ReactNode;
}

export interface TableProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  getRowKey: (row: Row) => Key;
  caption?: ReactNode;
  emptyMessage?: ReactNode;
  className?: string;
}

export function Table<Row>({
  caption,
  className,
  columns,
  emptyMessage = "No data available.",
  getRowKey,
  rows,
}: TableProps<Row>) {
  const wrapperClassName = ["aid-ds-table-wrap", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClassName}>
      <table className="aid-ds-table">
        {caption != null && <caption>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={Math.max(columns.length, 1)}>{emptyMessage}</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={getRowKey(row)}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render(row)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

Table.displayName = "Table";
