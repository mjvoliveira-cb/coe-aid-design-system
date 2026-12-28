import { useId, type ReactNode } from "react";

export type EmptyStateKind = "no-data" | "no-results" | "initial";

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  visual?: ReactNode;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  kind?: EmptyStateKind;
  className?: string;
}

export function EmptyState({
  className,
  description,
  kind = "no-data",
  primaryAction,
  secondaryAction,
  title,
  visual,
}: EmptyStateProps) {
  const headingId = `aid-ds-empty-state-title-${useId()}`;
  const classes = ["aid-ds-empty-state", className].filter(Boolean).join(" ");

  return (
    <section className={classes} data-kind={kind} aria-labelledby={headingId}>
      {visual != null && (
        <div className="aid-ds-empty-state__visual" aria-hidden="true">
          {visual}
        </div>
      )}
      <h2 id={headingId}>{title}</h2>
      {description != null && (
        <p className="aid-ds-empty-state__description">{description}</p>
      )}
      {(primaryAction != null || secondaryAction != null) && (
        <div className="aid-ds-empty-state__actions">
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </section>
  );
}

EmptyState.displayName = "EmptyState";
