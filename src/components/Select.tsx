import {
  forwardRef,
  useId,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label: ReactNode;
  options: readonly SelectOption[];
  placeholder?: string;
  helperText?: ReactNode;
  errorMessage?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    {
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      className,
      errorMessage,
      helperText,
      id,
      label,
      options,
      placeholder,
      required,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const selectId = id ?? `aid-ds-select-${generatedId}`;
    const helperId = helperText == null ? undefined : `${selectId}-helper`;
    const errorId = errorMessage == null ? undefined : `${selectId}-error`;
    const describedBy =
      [ariaDescribedBy, helperId, errorId].filter(Boolean).join(" ") || undefined;
    const classes = ["aid-ds-select", className].filter(Boolean).join(" ");

    return (
      <div className="aid-ds-field">
        <label className="aid-ds-field__label" htmlFor={selectId}>
          {label}
        </label>
        <select
          {...props}
          ref={ref}
          id={selectId}
          className={classes}
          required={required}
          aria-describedby={describedBy}
          aria-invalid={errorMessage == null ? ariaInvalid : true}
        >
          {placeholder != null && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        {helperText != null && (
          <div className="aid-ds-field__helper" id={helperId}>
            {helperText}
          </div>
        )}
        {errorMessage != null && (
          <div className="aid-ds-field__error" id={errorId}>
            {errorMessage}
          </div>
        )}
      </div>
    );
  },
);

Select.displayName = "Select";
