import {
  Badge,
  Button,
  Card,
  Dialog,
  ConfirmationDialog,
  DataTablePattern,
  EmptyState,
  FilterBar,
  FormLayout,
  Input,
  KpiPanel,
  PageHeader,
  Search,
  Select,
  Table,
  type BadgeProps,
  type ButtonProps,
  type CardProps,
  type DialogProps,
  type ConfirmationDialogProps,
  type DataTablePatternProps,
  type EmptyStateProps,
  type FilterBarProps,
  type FormLayoutProps,
  type InputProps,
  type KpiItem,
  type KpiPanelProps,
  type PageHeaderProps,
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
const pageHeader: PageHeaderProps = {
  title: "Initiatives",
  description: "Review current work.",
};
const kpis: readonly KpiItem[] = [
  { key: "active", label: "Active", value: 12, status: { label: "On track", variant: "success" } },
];
const kpiPanel: KpiPanelProps = { title: "Overview", items: kpis };
const filterBar: FilterBarProps = { search: <Search aria-label="Search initiatives" />, filters: <Select label="Category" options={options} /> };
const formLayout: FormLayoutProps = { title: "New initiative", onSubmit: (event) => event.preventDefault() };
const dataTable: DataTablePatternProps<InitiativeRow> = {
  columns,
  rows: [{ id: "one", name: "Workflow improvement" }],
  getRowKey: (row) => row.id,
  emptyState: "No initiatives.",
  rowActions: (row) => <Button aria-label={`Open ${row.name}`}>Open</Button>,
};
const confirmation: ConfirmationDialogProps = {
  open: false,
  title: "Confirm action",
  onConfirm: () => undefined,
  onCancel: () => undefined,
  confirmLoading: false,
};
const emptyState: EmptyStateProps = { kind: "no-results", title: "No results" };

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
      <PageHeader {...pageHeader} />
      <KpiPanel {...kpiPanel} />
      <FilterBar {...filterBar} />
      <FormLayout {...formLayout} />
      <DataTablePattern {...dataTable} />
      <ConfirmationDialog {...confirmation} />
      <EmptyState {...emptyState} />
    </>
  );
}
