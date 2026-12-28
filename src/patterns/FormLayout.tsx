import {
  forwardRef,
  useId,
  type FormHTMLAttributes,
  type ReactNode,
} from "react";

export interface FormLayoutProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
}

export const FormLayout = forwardRef<HTMLFormElement, FormLayoutProps>(
  function FormLayout(
    {
      "aria-describedby": ariaDescribedBy,
      "aria-labelledby": ariaLabelledBy,
      children,
      className,
      description,
      footer,
      title,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const titleId = title == null ? undefined : `aid-ds-form-title-${generatedId}`;
    const descriptionId =
      description == null ? undefined : `aid-ds-form-description-${generatedId}`;
    const describedBy =
      [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined;
    const labelledBy =
      [ariaLabelledBy, titleId].filter(Boolean).join(" ") || undefined;
    const classes = ["aid-ds-form-layout", className].filter(Boolean).join(" ");

    return (
      <form
        {...props}
        ref={ref}
        className={classes}
        aria-describedby={describedBy}
        aria-labelledby={labelledBy}
      >
        {(title != null || description != null) && (
          <header className="aid-ds-form-layout__header">
            {title != null && <h2 id={titleId}>{title}</h2>}
            {description != null && (
              <p id={descriptionId}>{description}</p>
            )}
          </header>
        )}
        <div className="aid-ds-form-layout__fields">{children}</div>
        {footer != null && (
          <footer className="aid-ds-form-layout__footer">{footer}</footer>
        )}
      </form>
    );
  },
);

FormLayout.displayName = "FormLayout";
