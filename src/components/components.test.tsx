import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";
import { Input } from "./Input";

afterEach(cleanup);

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
