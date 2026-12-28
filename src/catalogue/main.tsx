import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Search,
  Select,
  Table,
  type TableColumn,
  ConfirmationDialog,
  DataTablePattern,
  EmptyState,
  FilterBar,
  FormLayout,
  KpiPanel,
  PageHeader,
} from "../index";

function mountPoint(id: string): HTMLElement {
  const target = document.getElementById(id);
  if (!(target instanceof HTMLElement)) {
    throw new Error(`Catalogue component preview mount point "${id}" is missing.`);
  }
  return target;
}

createRoot(mountPoint("button-library-preview")).render(
  <>
    <Button>Primary action</Button>
    <Button variant="secondary">Secondary action</Button>
    <Button disabled>Disabled</Button>
    <Button loading>Saving</Button>
  </>,
);

createRoot(mountPoint("input-library-preview")).render(
  <div className="aid-ds-input-preview">
    <Input
      label="Project name"
      placeholder="Enter a name"
      helperText="Use a short, descriptive name."
      required
    />
    <Input label="Reference" placeholder="Not editable" disabled />
    <Input
      label="Owner email"
      placeholder="name@example.com"
      errorMessage="Enter a valid email address."
      type="email"
    />
  </div>,
);

createRoot(mountPoint("search-input-library-preview")).render(
  <div className="aid-ds-input-preview">
    <Search label="Search initiatives" placeholder="Search by name" />
    <Search aria-label="Archived initiative search" disabled />
  </div>,
);

createRoot(mountPoint("select-library-preview")).render(
  <div className="aid-ds-input-preview">
    <Select
      label="Initiative category"
      placeholder="Choose a category"
      options={[
        { value: "operations", label: "Operations" },
        { value: "data", label: "Data and analytics" },
        { value: "experience", label: "Employee experience" },
      ]}
      helperText="A specimen value selector; no data is submitted."
    />
    <Select
      label="Locked category"
      value="operations"
      disabled
      options={[{ value: "operations", label: "Operations" }]}
    />
  </div>,
);

createRoot(mountPoint("card-library-preview")).render(
  <>
    <Card>
      <span className="eyebrow">WORKSPACE</span>
      <h3>Ideas in progress</h3>
      <p>Give every initiative a clear owner, status and next step.</p>
      <Badge variant="success">On track</Badge>
    </Card>
    <Card>
      <span className="eyebrow">OVERVIEW</span>
      <h3>Make space for clarity</h3>
      <p>Use a surface to distinguish supporting content.</p>
      <Button variant="secondary">View details</Button>
    </Card>
  </>,
);

createRoot(mountPoint("badge-library-preview")).render(
  <div className="aid-ds-badge-preview">
    <Badge>Category</Badge>
    <Badge variant="success">On track</Badge>
    <Badge variant="warning">In review</Badge>
    <Badge variant="error">Blocked</Badge>
    <Badge variant="info">Information</Badge>
  </div>,
);

createRoot(mountPoint("foundation-badge-preview")).render(
  <>
    <Badge variant="success">Success</Badge>
    <Badge variant="warning">Needs attention</Badge>
    <Badge variant="error">Error</Badge>
    <span className="chart-key"><i />Category A</span>
    <span className="chart-key chart-two"><i />Category B</span>
    <span className="chart-key chart-three"><i />Category C</span>
  </>,
);

createRoot(mountPoint("project-update-badge-preview")).render(
  <>
    <strong>Project update</strong>
    <p>The team has reviewed the proposal and identified the next steps.</p>
    <Badge variant="warning">Awaiting review</Badge>
  </>,
);

type InitiativeRow = {
  initiative: string;
  owner: string;
  status: "success" | "warning";
  statusLabel: string;
};

const initiativeColumns: readonly TableColumn<InitiativeRow>[] = [
  {
    key: "initiative",
    header: "Initiative",
    render: (row) => row.initiative,
  },
  { key: "owner", header: "Owner", render: (row) => row.owner },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge variant={row.status}>{row.statusLabel}</Badge>,
  },
];

const initiativeRows: readonly InitiativeRow[] = [
  {
    initiative: "Workflow improvement",
    owner: "Operations",
    status: "success",
    statusLabel: "On track",
  },
  {
    initiative: "Knowledge assistant",
    owner: "Technology",
    status: "warning",
    statusLabel: "In review",
  },
];

createRoot(mountPoint("table-library-preview")).render(
  <Table
    caption="Initiative review specimen"
    columns={initiativeColumns}
    rows={initiativeRows}
    getRowKey={(row) => row.initiative}
  />,
);

function DialogPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog specimen</Button>
      <Dialog
        open={open}
        title="Review the proposed action"
        description="This example demonstrates a native modal surface. No application data or workflow is connected."
        onClose={() => setOpen(false)}
        footer={
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      >
        <p>Dialog content stays focused on the current task.</p>
      </Dialog>
    </>
  );
}

createRoot(mountPoint("dialog-library-preview")).render(<DialogPreview />);

createRoot(mountPoint("page-header-pattern-preview")).render(
  <PageHeader
    title="Initiatives"
    description="Review and coordinate work across teams."
    breadcrumbs={
      <nav aria-label="Breadcrumb">
        <a href="#top">Home</a> / <a href="#data">Portfolio</a>
      </nav>
    }
    actions={
      <>
        <Button variant="secondary">Export</Button>
        <Button>Create initiative</Button>
      </>
    }
  />,
);

createRoot(mountPoint("kpi-panel-pattern-preview")).render(
  <KpiPanel
    title="Portfolio overview"
    items={[
      {
        key: "active",
        label: "Active initiatives",
        value: 24,
        description: "Across participating teams",
        status: { label: "On track", variant: "success" },
      },
      {
        key: "review",
        label: "In review",
        value: 6,
        description: "Awaiting a decision",
      },
      {
        key: "blocked",
        label: "Needs attention",
        value: 2,
        status: { label: "Review", variant: "warning" },
      },
    ]}
  />,
);

function FilterBarPatternPreview() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  return (
    <FilterBar
      search={
        <Search
          label="Search initiatives"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Search by name"
        />
      }
      filters={
        <Select
          label="Category"
          value={category}
          onChange={(event) => setCategory(event.currentTarget.value)}
          placeholder="All categories"
          options={[
            { value: "operations", label: "Operations" },
            { value: "data", label: "Data and analytics" },
          ]}
        />
      }
      actions={<Button variant="secondary">Export</Button>}
    />
  );
}

createRoot(mountPoint("filter-bar-pattern-preview")).render(
  <FilterBarPatternPreview />,
);

createRoot(mountPoint("form-layout-pattern-preview")).render(
  <FormLayout
    title="Create an initiative"
    description="Add a name and choose a category to start."
    onSubmit={(event) => event.preventDefault()}
    footer={
      <>
        <Button variant="secondary" type="reset">
          Clear
        </Button>
        <Button type="submit">Save draft</Button>
      </>
    }
  >
    <Input label="Initiative name" placeholder="Enter a name" required />
    <Select
      label="Category"
      placeholder="Choose a category"
      options={[
        { value: "operations", label: "Operations" },
        { value: "data", label: "Data and analytics" },
      ]}
    />
  </FormLayout>,
);

type PatternInitiative = {
  id: string;
  name: string;
  owner: string;
  status: "success" | "warning";
  statusLabel: string;
};

const patternInitiativeColumns: readonly TableColumn<PatternInitiative>[] = [
  { key: "name", header: "Initiative", render: (row) => row.name },
  { key: "owner", header: "Owner", render: (row) => row.owner },
  {
    key: "status",
    header: "Status",
    render: (row) => <Badge variant={row.status}>{row.statusLabel}</Badge>,
  },
];

createRoot(mountPoint("data-table-pattern-preview")).render(
  <DataTablePattern
    caption="Initiative review"
    columns={patternInitiativeColumns}
    rows={[
      {
        id: "workflow",
        name: "Workflow improvement",
        owner: "Operations",
        status: "success",
        statusLabel: "On track",
      },
      {
        id: "knowledge",
        name: "Knowledge assistant",
        owner: "Technology",
        status: "warning",
        statusLabel: "In review",
      },
    ]}
    getRowKey={(row) => row.id}
    rowActions={(row) => (
      <Button variant="secondary" aria-label={`View ${row.name}`}>
        View
      </Button>
    )}
  />,
);

function ConfirmationDialogPatternPreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Archive initiative</Button>
      <ConfirmationDialog
        open={open}
        title="Archive initiative?"
        description="The initiative will be removed from active views."
        confirmLabel="Archive"
        onConfirm={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}

createRoot(mountPoint("confirmation-dialog-pattern-preview")).render(
  <ConfirmationDialogPatternPreview />,
);

createRoot(mountPoint("empty-state-pattern-preview")).render(
  <div className="aid-ds-empty-state-preview">
    <EmptyState
      kind="no-results"
      title="No initiatives found"
      description="Try changing the search or filter criteria."
      primaryAction={
        <Button variant="secondary">Clear filters</Button>
      }
    />
    <EmptyState
      kind="initial"
      title="Start with an idea"
      description="Create an initiative to begin organizing the work."
      primaryAction={<Button>Create initiative</Button>}
      secondaryAction={<Button variant="secondary">Learn more</Button>}
    />
  </div>,
);
