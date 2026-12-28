import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import { Dialog } from "./Dialog";
import { Input } from "./Input";
import { Search } from "./Search";
import { Select } from "./Select";
import { Table, type TableColumn } from "./Table";

const dialogMethods = ["showModal", "close"] as const;
let dialogMethodDescriptors: Partial<
  Record<(typeof dialogMethods)[number], PropertyDescriptor>
>;

beforeEach(() => {
  dialogMethodDescriptors = Object.fromEntries(
    dialogMethods.map((method) => [
      method,
      Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, method),
    ]),
  );

  Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
    configurable: true,
    value: vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    }),
  });
  Object.defineProperty(HTMLDialogElement.prototype, "close", {
    configurable: true,
    value: vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
      this.dispatchEvent(new Event("close"));
    }),
  });
});

afterEach(() => {
  cleanup();
  for (const method of dialogMethods) {
    const descriptor = dialogMethodDescriptors[method];
    if (descriptor) {
      Object.defineProperty(HTMLDialogElement.prototype, method, descriptor);
    } else {
      Reflect.deleteProperty(HTMLDialogElement.prototype, method);
    }
  }
});

describe("Button", () => {
  it("uses a native button with a default type and supports its action", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports the secondary variant and native disabled state", () => {
    render(
      <Button variant="secondary" disabled>
        Cancel
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Cancel" });
    expect(button.classList.contains("aid-ds-button--secondary")).toBe(true);
    expect((button as HTMLButtonElement).disabled).toBe(true);
  });

  it("exposes loading as busy and prevents activation", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Save" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect((button as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("preserves a caller-provided busy state", () => {
    render(<Button aria-busy="true">Updating</Button>);
    expect(screen.getByRole("button", { name: "Updating" }).getAttribute("aria-busy")).toBe("true");
  });
});

describe("Input", () => {
  it("associates its label, helper text, required state, and error with the input", () => {
    render(
      <Input
        label="Project name"
        helperText="Use a short name."
        errorMessage="A project name is required."
        required
      />,
    );

    const input = screen.getByRole("textbox", { name: "Project name" });
    const descriptionIds = input.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect((input as HTMLInputElement).required).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(descriptionIds).toHaveLength(2);
    expect(descriptionIds.every((id) => document.getElementById(id) !== null)).toBe(true);
  });

  it("preserves a supplied id, placeholder, described-by value, and disabled state", () => {
    render(
      <>
        <p id="existing-help">Existing instructions.</p>
        <Input
          id="reference"
          label="Reference"
          placeholder="Enter a reference"
          aria-describedby="existing-help"
          disabled
        />
      </>,
    );

    const input = screen.getByRole("textbox", { name: "Reference" });
    expect(input.getAttribute("id")).toBe("reference");
    expect(input.getAttribute("placeholder")).toBe("Enter a reference");
    expect(input.getAttribute("aria-describedby")).toBe("existing-help");
    expect((input as HTMLInputElement).disabled).toBe(true);
  });
});

describe("Badge", () => {
  it("renders its label and semantic variant", () => {
    render(<Badge variant="warning">Awaiting review</Badge>);

    const badge = screen.getByText("Awaiting review");
    expect(badge.tagName).toBe("SPAN");
    expect(badge.classList.contains("aid-ds-badge--warning")).toBe(true);
  });

  it("supports the neutral and info API variants without inventing an info color", () => {
    const { container } = render(
      <>
        <Badge>Category</Badge>
        <Badge variant="info">Information</Badge>
      </>,
    );

    expect(container.querySelectorAll(".aid-ds-badge--neutral")).toHaveLength(1);
    expect(container.querySelectorAll(".aid-ds-badge--info")).toHaveLength(1);
  });
});

describe("Card", () => {
  it("renders standard children in a non-interactive content container", () => {
    render(
      <Card data-testid="card">
        <h2>Initiative</h2>
        <p>Supporting content</p>
      </Card>,
    );

    expect(screen.getByTestId("card").tagName).toBe("DIV");
    expect(screen.getByRole("heading", { name: "Initiative" })).toBeTruthy();
    expect(screen.getByText("Supporting content")).toBeTruthy();
  });
});

describe("Select", () => {
  it("associates the label and changes its native selected value", () => {
    const onChange = vi.fn();
    render(
      <Select
        label="Initiative category"
        defaultValue="operations"
        onChange={onChange}
        options={[
          { value: "operations", label: "Operations" },
          { value: "data", label: "Data and analytics" },
        ]}
        placeholder="Choose a category"
      />,
    );

    const select = screen.getByRole("combobox", { name: "Initiative category" });
    expect((select as HTMLSelectElement).value).toBe("operations");
    fireEvent.change(select, { target: { value: "data" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect((select as HTMLSelectElement).value).toBe("data");
  });

  it("preserves disabled, required and error-description semantics", () => {
    render(
      <Select
        label="Category"
        disabled
        required
        errorMessage="Choose an available category."
        options={[{ value: "operations", label: "Operations" }]}
      />,
    );

    const select = screen.getByRole("combobox", { name: "Category" });
    expect((select as HTMLSelectElement).disabled).toBe(true);
    expect((select as HTMLSelectElement).required).toBe(true);
    expect(select.getAttribute("aria-invalid")).toBe("true");
    expect(document.getElementById(select.getAttribute("aria-describedby") ?? "")).toBeTruthy();
  });
});

describe("Search", () => {
  it("reuses the native Input in search mode and forwards value changes", () => {
    const onChange = vi.fn();
    render(
      <Search
        label="Search initiatives"
        value="workflow"
        onChange={onChange}
        placeholder="Search by name"
      />,
    );

    const input = screen.getByRole("searchbox", { name: "Search initiatives" });
    expect((input as HTMLInputElement).value).toBe("workflow");
    fireEvent.change(input, { target: { value: "assistant" } });
    expect(onChange).toHaveBeenCalledOnce();
    expect(input.getAttribute("placeholder")).toBe("Search by name");
  });

  it("supports an accessible name without a visible label and a disabled state", () => {
    render(<Search aria-label="Search projects" disabled />);

    const input = screen.getByRole("searchbox", { name: "Search projects" });
    expect((input as HTMLInputElement).disabled).toBe(true);
    expect(document.querySelector(".aid-ds-field__label--visually-hidden")).toBeTruthy();
  });
});

describe("Dialog", () => {
  it("opens as a named native modal and reports close actions", () => {
    const onClose = vi.fn();
    render(
      <Dialog
        open
        title="Review action"
        description="Confirm the proposed change."
        onClose={onClose}
        footer={<Button>Confirm</Button>}
      >
        <p>Dialog content</p>
      </Dialog>,
    );

    const dialog = screen.getByRole("dialog", { name: "Review action" });
    expect((dialog as HTMLDialogElement).open).toBe(true);
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
    expect((dialog as HTMLDialogElement).open).toBe(false);
  });

  it("closes when the controlled open state becomes false", () => {
    const { rerender } = render(
      <Dialog open title="Review action" onClose={() => undefined}>
        <p>Dialog content</p>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Review action" });
    expect((dialog as HTMLDialogElement).open).toBe(true);

    rerender(
      <Dialog open={false} title="Review action" onClose={() => undefined}>
        <p>Dialog content</p>
      </Dialog>,
    );
    expect((dialog as HTMLDialogElement).open).toBe(false);
  });

  it("closes on Escape and reports the close action", () => {
    const onClose = vi.fn();
    render(
      <Dialog open title="Review action" onClose={onClose}>
        <p>Dialog content</p>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Review action" });

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect((dialog as HTMLDialogElement).open).toBe(false);
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe("Table", () => {
  type Row = { id: string; name: string; owner: string };
  const columns: readonly TableColumn<Row>[] = [
    { key: "name", header: "Initiative", render: (row) => row.name },
    { key: "owner", header: "Owner", render: (row) => row.owner },
  ];

  it("renders a caption, semantic headers and typed rows", () => {
    render(
      <Table
        caption="Initiative review"
        columns={columns}
        rows={[{ id: "one", name: "Workflow improvement", owner: "Operations" }]}
        getRowKey={(row) => row.id}
      />,
    );

    const table = screen.getByRole("table", { name: "Initiative review" });
    expect(table.querySelectorAll('th[scope="col"]')).toHaveLength(2);
    expect(screen.getByText("Workflow improvement")).toBeTruthy();
    expect(screen.getByText("Operations")).toBeTruthy();
  });

  it("renders an empty state in a cell spanning the configured columns", () => {
    render(
      <Table columns={columns} rows={[]} getRowKey={(row) => row.id} />,
    );

    expect(screen.getByText("No data available.")).toBeTruthy();
    expect(
      document.querySelector(".aid-ds-table tbody td")?.getAttribute("colspan"),
    ).toBe("2");
  });
});
