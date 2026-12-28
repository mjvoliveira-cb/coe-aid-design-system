import { Input, type InputProps } from "./Input";

type SearchName =
  | { label: NonNullable<InputProps["label"]>; "aria-label"?: string }
  | { label?: never; "aria-label": string };

export type SearchProps = Omit<
  InputProps,
  "label" | "labelHidden" | "type"
> &
  SearchName;

export function Search(props: SearchProps) {
  const { label, "aria-label": ariaLabel, ...inputProps } = props;

  if (label == null && !ariaLabel.trim()) {
    throw new Error("Search requires a non-empty label or aria-label.");
  }

  const fieldLabel = label ?? ariaLabel;

  return (
    <Input
      {...inputProps}
      type="search"
      label={fieldLabel}
      labelHidden={label == null}
      aria-label={ariaLabel}
    />
  );
}

Search.displayName = "Search";
