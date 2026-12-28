import { forwardRef, type ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      "aria-busy": ariaBusy,
      children,
      className,
      disabled = false,
      loading = false,
      type = "button",
      variant = "primary",
      ...props
    },
    ref,
  ) {
    const classes = ["aid-ds-button", `aid-ds-button--${variant}`, className]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        {...props}
        ref={ref}
        className={classes}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || ariaBusy}
      >
        {children}
        {loading && (
          <span className="aid-ds-button__busy" aria-hidden="true">
            …
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
