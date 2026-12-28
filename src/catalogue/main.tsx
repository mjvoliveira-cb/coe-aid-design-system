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
