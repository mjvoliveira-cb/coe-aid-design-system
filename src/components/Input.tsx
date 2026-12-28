import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  helperText?: ReactNode;
  errorMessage?: ReactNode;
  labelHidden?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      "aria-describedby": ariaDescribedBy,
      "aria-invalid": ariaInvalid,
      className,
      errorMessage,
      helperText,
      id,
      label,
      labelHidden = false,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = id ?? `aid-ds-input-${generatedId}`;
    const helperId = helperText == null ? undefined : `${inputId}-helper`;
    const errorId = errorMessage == null ? undefined : `${inputId}-error`;
    const describedBy = [ariaDescribedBy, helperId, errorId].filter(Boolean).join(" ") || undefined;
    const classes = ["aid-ds-input", className].filter(Boolean).join(" ");

    return (
      <div className="aid-ds-field">
        <label
          className={[
            "aid-ds-field__label",
            labelHidden && "aid-ds-field__label--visually-hidden",
          ]
            .filter(Boolean)
            .join(" ")}
          htmlFor={inputId}
        >
          {label}
        </label>
        <input
          {...props}
          ref={ref}
          id={inputId}
          className={classes}
          aria-describedby={describedBy}
          aria-invalid={errorMessage == null ? ariaInvalid : true}
        />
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

Input.displayName = "Input";
