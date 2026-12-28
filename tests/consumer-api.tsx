import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Search,
  Select,
  Table,
  type BadgeProps,
  type ButtonProps,
  type CardProps,
  type DialogProps,
  type InputProps,
  type SearchProps,
  type SelectOption,
  type SelectProps,
  type TableColumn,
  type TableProps,
} from "carlsberg-aid-design-system";

type InitiativeRow = { id: string; name: string };

const action: ButtonProps = {
  type: "button",
  variant: "secondary",
  loading: false,
};
const field: InputProps = {
  label: "Project name",
  required: true,
  helperText: "Use a short name.",
};
const badge: BadgeProps = { variant: "success" };
const card: CardProps = { "aria-label": "Initiative summary" };
const search: SearchProps = { "aria-label": "Search initiatives" };
const options: readonly SelectOption[] = [{ value: "data", label: "Data" }];
const select: SelectProps = { label: "Category", options, value: "data" };
const columns: readonly TableColumn<InitiativeRow>[] = [
  { key: "name", header: "Initiative", render: (row) => row.name },
];
const table: TableProps<InitiativeRow> = {
  columns,
  rows: [{ id: "one", name: "Workflow improvement" }],
  getRowKey: (row) => row.id,
};
const dialog: DialogProps = {
  open: false,
  title: "Review action",
  children: "Details",
  onClose: () => undefined,
};

export function ConsumerApiExample() {
  return (
    <>
      <Button {...action}>Cancel</Button>
      <Input {...field} />
      <Badge {...badge}>On track</Badge>
      <Card {...card}>Summary</Card>
      <Search {...search} />
      <Select {...select} />
      <Table {...table} />
      <Dialog {...dialog} />
    </>
  );
}
