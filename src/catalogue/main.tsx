import { createRoot } from "react-dom/client";
import { Button, Input } from "../index";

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
  <Input label="Search initiatives" type="search" placeholder="Search by name" />,
);

createRoot(mountPoint("motion-button-preview")).render(
  <Button variant="secondary">Hover or focus me</Button>,
);

createRoot(mountPoint("card-button-preview")).render(
  <Button variant="secondary">View details</Button>,
);

createRoot(mountPoint("dialog-open-button")).render(
  <Button data-dialog-open="example-dialog">Open dialog specimen</Button>,
);

createRoot(mountPoint("dialog-close-button")).render(
  <Button variant="secondary" type="submit">
    Close dialog
  </Button>,
);
